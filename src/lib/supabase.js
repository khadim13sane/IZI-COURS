/**
 * Client Supabase Full-Stack (ES Module natif, zéro bundler) pour Daraji.
 * - Utilise /api/config en production (Vercel) et la clé publique publishable (protégée par RLS) en local.
 * - Fonctionne silencieusement en mode invité / hors connexion sans jamais bloquer l'interface.
 * - Synchronisation bidirectionnelle Cloud <-> localStorage (profil, leçons, quiz, TD, dissertations, examens).
 * - Support temps réel pour : Pass Daraji, « À la une » cloud, Devoirs Profs & Copies élèves, Stats Admin.
 */

const TD_PROGRESS_KEY = 'daraji_td_progress_v1';
const DISS_PROGRESS_KEY = 'daraji_annales_diss_v1';
const MOCK_EXAMS_KEY = 'daraji_mock_exams_v1';

// Configuration publique non sensible (protégée côté Postgres par Row Level Security strict)
const DEFAULT_PUBLIC_CONFIG = {
  supabaseUrl: 'https://edbfqicpgzkplxhjcfjy.supabase.co',
  supabaseAnonKey: 'sb_publishable_a4g9Bb_q3Qz1D_laTUHA8A_p72M1n1x',
  aiEnabled: false,
  paymentsEnabled: false
};

let supabaseClient = null;
let cachedConfig = null;
let initPromise = null;
let currentSessionUser = null;
let cachedActivePass = null;
let cachedCloudFeatured = null;
let syncDebounceTimer = null;
const authListeners = new Set();

export function onSupabaseAuthChange(cb) {
  if (typeof cb === 'function') authListeners.add(cb);
  return () => authListeners.delete(cb);
}

function isBrowserOnline() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  return typeof fetch === 'function';
}

async function loadPublicConfig() {
  if (cachedConfig) return cachedConfig;

  if (typeof window !== 'undefined' && window.__DARAJI_CONFIG__) {
    cachedConfig = window.__DARAJI_CONFIG__;
    return cachedConfig;
  }

  if (!isBrowserOnline()) {
    cachedConfig = { ...DEFAULT_PUBLIC_CONFIG };
    return cachedConfig;
  }

  try {
    const res = await fetch('/api/config', { method: 'GET', cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data?.supabaseUrl && data?.supabaseAnonKey) {
        cachedConfig = {
          supabaseUrl: String(data.supabaseUrl),
          supabaseAnonKey: String(data.supabaseAnonKey),
          aiEnabled: Boolean(data.aiEnabled),
          paymentsEnabled: Boolean(data.paymentsEnabled)
        };
        return cachedConfig;
      }
    }
  } catch {
    // Mode statique local (python http.server) : repli propre sur la config publique
  }

  cachedConfig = { ...DEFAULT_PUBLIC_CONFIG };
  return cachedConfig;
}

export async function initSupabase() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    if (!isBrowserOnline()) return null;
    const cfg = await loadPublicConfig();
    if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
      return null;
    }
    try {
      const mod = await import('https://esm.sh/@supabase/supabase-js@2');
      if (!mod?.createClient) return null;
      supabaseClient = mod.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
      const { data } = await supabaseClient.auth.getUser();
      currentSessionUser = data?.user || null;
      if (currentSessionUser) {
        await refreshActiveSubscription();
      }
      supabaseClient.auth.onAuthStateChange((event, session) => {
        currentSessionUser = session?.user || null;
        if (currentSessionUser) {
          refreshActiveSubscription().catch(() => null);
        } else {
          cachedActivePass = null;
        }
        authListeners.forEach((cb) => {
          try {
            cb(event, currentSessionUser);
          } catch {
            // ignore listener error
          }
        });
      });
      return supabaseClient;
    } catch {
      return null;
    }
  })();
  return initPromise;
}

export function isSupabaseConfigured() {
  return Boolean(supabaseClient);
}

export function getCurrentUser() {
  return currentSessionUser;
}

export function getCachedActivePass() {
  return cachedActivePass;
}

export function isCloudPassActive() {
  if (!cachedActivePass) return false;
  if (cachedActivePass.status !== 'active') return false;
  if (!cachedActivePass.expires_at) return true;
  return new Date(cachedActivePass.expires_at).getTime() > Date.now();
}

export function getCachedCloudFeatured() {
  return cachedCloudFeatured;
}

export async function getAccessToken() {
  if (!supabaseClient) return '';
  try {
    const { data } = await supabaseClient.auth.getSession();
    return data?.session?.access_token || '';
  } catch {
    return '';
  }
}

export async function signInWithGoogle() {
  const client = await initSupabase();
  if (!client) {
    return { ok: false, error: 'Connexion Google indisponible hors ligne.' };
  }
  const redirectTo =
    typeof window !== 'undefined' && window.location
      ? `${window.location.origin}${window.location.pathname}${window.location.hash || '#/'}`
      : undefined;
  const { data, error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: { prompt: 'select_account' }
    }
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true, url: data?.url || '' };
}

export async function signUpWithEmail(email, password, firstName = '') {
  const client = await initSupabase();
  if (!client) {
    return { ok: false, error: 'Synchronisation cloud indisponible hors connexion.' };
  }
  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: firstName ? { data: { first_name: firstName } } : undefined
  });
  if (error) return { ok: false, error: error.message };
  currentSessionUser = data?.user || null;
  return { ok: true, user: currentSessionUser };
}

export async function signInWithEmail(email, password) {
  const client = await initSupabase();
  if (!client) {
    return { ok: false, error: 'Synchronisation cloud indisponible hors connexion.' };
  }
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, error: error.message };
  currentSessionUser = data?.user || null;
  await refreshActiveSubscription();
  return { ok: true, user: currentSessionUser };
}

export async function signOutCloud() {
  if (!supabaseClient) return { ok: true };
  await supabaseClient.auth.signOut();
  currentSessionUser = null;
  cachedActivePass = null;
  return { ok: true };
}

export async function refreshActiveSubscription() {
  const client = await initSupabase();
  if (!client || !currentSessionUser) {
    cachedActivePass = null;
    return null;
  }
  try {
    const { data } = await client
      .from('subscriptions')
      .select('provider, plan, status, expires_at')
      .eq('user_id', currentSessionUser.id)
      .eq('status', 'active')
      .gt('expires_at', new Date().toISOString())
      .order('expires_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    cachedActivePass = data || null;
    return cachedActivePass;
  } catch {
    return cachedActivePass;
  }
}

export const fetchActiveSubscription = refreshActiveSubscription;

function readJsonLocal(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonLocal(key, value) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // ignore
  }
}

/**
 * Synchronisation bidirectionnelle complète Cloud <-> localStorage :
 * 1. Télécharge l'état cloud (profil, leçons, quiz, TD, dissertations) et le fusionne localement.
 * 2. Envoie les progrès locaux les plus récents vers Supabase.
 */
export async function syncLocalToSupabase(store) {
  const client = await initSupabase();
  if (!client) return { synced: false, reason: 'unconfigured' };

  const { data: userData } = await client.auth.getUser();
  const user = userData?.user;
  if (!user) return { synced: false, reason: 'guest' };
  currentSessionUser = user;

  try {
    // --- PHASE 1 : PULL CLOUD -> LOCAL (fusion sans perte) ---
    const [profileRes, lessonsRes, tdRes, dissRes] = await Promise.all([
      client.from('profiles').select('*').eq('user_id', user.id).maybeSingle(),
      client.from('lesson_progress').select('*').eq('user_id', user.id),
      client.from('td_progress').select('*').eq('user_id', user.id),
      client.from('dissertation_progress').select('*').eq('user_id', user.id)
    ]);

    const cloudProfile = profileRes.data;
    const state = store.getState();

    if (cloudProfile && typeof store.hydrateFromCloud === 'function') {
      store.hydrateFromCloud({
        profile: cloudProfile,
        lessonRows: lessonsRes.data || []
      });
    }

    // Fusion TD cloud -> local
    if (Array.isArray(tdRes.data) && tdRes.data.length > 0) {
      const localTd = readJsonLocal(TD_PROGRESS_KEY, {});
      let changed = false;
      for (const row of tdRes.data) {
        const cur = localTd[row.td_id] || { completed: [], drafts: {} };
        const mergedCompleted = [...new Set([...(cur.completed || []), ...(row.completed_exercises || []).map(Number)])];
        const mergedDrafts = { ...(row.drafts || {}), ...(cur.drafts || {}) };
        localTd[row.td_id] = { completed: mergedCompleted, drafts: mergedDrafts };
        changed = true;
      }
      if (changed) writeJsonLocal(TD_PROGRESS_KEY, localTd);
    }

    // Fusion Dissertations cloud -> local
    if (Array.isArray(dissRes.data) && dissRes.data.length > 0) {
      const localDiss = readJsonLocal(DISS_PROGRESS_KEY, {});
      let changed = false;
      for (const row of dissRes.data) {
        const cur = localDiss[row.annale_id] || {};
        localDiss[row.annale_id] = {
          unlocked: Boolean(cur.unlocked || row.unlocked),
          draft: cur.draft || row.draft || '',
          onPaper: Boolean(cur.onPaper || row.on_paper)
        };
        changed = true;
      }
      if (changed) writeJsonLocal(DISS_PROGRESS_KEY, localDiss);
    }

    // --- PHASE 2 : PUSH LOCAL -> CLOUD ---
    const freshState = store.getState();
    const profile = freshState.profile || {};

    await client.from('profiles').upsert(
      {
        user_id: user.id,
        first_name: profile.firstName || '',
        last_name: profile.lastName || '',
        school: profile.school || '',
        class_id: profile.classId || '3eme',
        series_id: profile.seriesId || '',
        series_label: profile.seriesLabel || '3ème',
        exam_goal: profile.examGoal || '',
        xp: Math.max(Number(freshState.xp) || 0, Number(cloudProfile?.xp) || 0),
        data_saver: Boolean(freshState.dataSaver)
      },
      { onConflict: 'user_id' }
    );

    const lessonIds = new Set([
      ...(freshState.completedLessons || []),
      ...(freshState.favorites || []),
      ...Object.keys(freshState.quizScores || {})
    ]);
    if (lessonIds.size > 0) {
      const rows = [...lessonIds].map((lessonId) => {
        const q = freshState.quizScores?.[lessonId];
        return {
          user_id: user.id,
          lesson_id: lessonId,
          completed: (freshState.completedLessons || []).includes(lessonId),
          is_favorite: (freshState.favorites || []).includes(lessonId),
          best_quiz_score: q ? Number(q.bestScore ?? q.score ?? 0) : null,
          best_quiz_total: q && Number(q.bestTotal ?? q.total) > 0 ? Number(q.bestTotal ?? q.total) : null
        };
      });
      await client.from('lesson_progress').upsert(rows, { onConflict: 'user_id,lesson_id' });
    }

    const tdMap = readJsonLocal(TD_PROGRESS_KEY, {});
    const tdRows = Object.entries(tdMap).map(([tdId, data]) => ({
      user_id: user.id,
      td_id: tdId,
      completed_exercises: Array.isArray(data?.completed) ? data.completed.map(Number) : [],
      drafts: data?.drafts && typeof data.drafts === 'object' ? data.drafts : {}
    }));
    if (tdRows.length > 0) {
      await client.from('td_progress').upsert(tdRows, { onConflict: 'user_id,td_id' });
    }

    const dissMap = readJsonLocal(DISS_PROGRESS_KEY, {});
    const dissRows = Object.entries(dissMap).map(([annaleId, data]) => ({
      user_id: user.id,
      annale_id: annaleId,
      unlocked: Boolean(data?.unlocked),
      draft: String(data?.draft || '').slice(0, 4000),
      on_paper: Boolean(data?.onPaper)
    }));
    if (dissRows.length > 0) {
      await client.from('dissertation_progress').upsert(dissRows, { onConflict: 'user_id,annale_id' });
    }

    await refreshActiveSubscription();
    return { synced: true, pulledProfile: Boolean(cloudProfile) };
  } catch {
    return { synced: false, reason: 'network_error' };
  }
}

export function scheduleCloudSync(store) {
  if (!currentSessionUser || !isBrowserOnline()) return;
  if (syncDebounceTimer) clearTimeout(syncDebounceTimer);
  syncDebounceTimer = setTimeout(() => {
    syncLocalToSupabase(store).catch(() => null);
  }, 1200);
}

/**
 * Enregistre un résultat d'examen blanc dans Supabase (en plus du stockage local).
 */
export async function saveMockExamResultCloud(entry) {
  const client = await initSupabase();
  if (!client || !currentSessionUser) return false;
  try {
    const { error } = await client.from('mock_exam_results').insert({
      user_id: currentSessionUser.id,
      exam_level: String(entry.examLevel || 'BFEM'),
      subject: String(entry.subject || 'Général'),
      format: String(entry.format || 'express'),
      score_on_20: Math.max(0, Math.min(20, Number(entry.scoreOn20 || 0))),
      mention: String(entry.mention || ''),
      duration_seconds: Math.max(0, Number(entry.durationSeconds || 0)),
      details: entry.details && typeof entry.details === 'object' ? entry.details : {}
    });
    return !error;
  } catch {
    return false;
  }
}

/**
 * « À la une » cloud (lecture publique + gestion admin).
 */
export async function fetchCloudFeaturedItems() {
  const client = await initSupabase();
  if (!client) return null;
  try {
    const { data, error } = await client
      .from('featured_items')
      .select('id, class_id, lesson_id, tag, title, description, image_url, display_order')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    if (error || !Array.isArray(data)) return null;
    cachedCloudFeatured = data.map((row) => ({
      id: row.id,
      classId: row.class_id,
      lessonId: row.lesson_id,
      tag: row.tag,
      title: row.title,
      description: row.description,
      image: row.image_url,
      href: `#/lecon/${row.lesson_id}`
    }));
    return cachedCloudFeatured;
  } catch {
    return null;
  }
}

export async function saveCloudFeaturedItem(item) {
  const client = await initSupabase();
  if (!client || !currentSessionUser) return { ok: false, error: 'Connexion Admin Supabase requise.' };
  try {
    const { data, error } = await client
      .from('featured_items')
      .insert({
        class_id: item.classId || '3eme',
        lesson_id: item.lessonId || '3eme-maths-01-racine-carree',
        tag: item.tag || 'À la une',
        title: item.title || 'Ressource',
        description: item.description || '',
        image_url: item.image || './assets/images/exam-prep.jpg',
        display_order: Number(item.displayOrder || 1),
        is_active: true
      })
      .select()
      .single();
    if (error) return { ok: false, error: error.message };
    await fetchCloudFeaturedItems();
    return { ok: true, item: data };
  } catch {
    return { ok: false, error: 'Erreur réseau Supabase.' };
  }
}

/**
 * Espace Prof Full-Stack : Devoirs en 1 clic & copies élèves temps réel.
 */
export async function createCloudAssignment(assignment) {
  const client = await initSupabase();
  if (!client) return { ok: false, offline: true };
  try {
    const { data, error } = await client
      .from('teacher_assignments')
      .insert({
        code: assignment.code,
        teacher_user_id: currentSessionUser?.id || null,
        teacher_name: assignment.teacherName,
        class_name: assignment.className,
        class_id: assignment.classId,
        subject_id: assignment.subjectId,
        lesson_ids: assignment.lessonIds || [],
        question_count: Number(assignment.questionCount || 5),
        due_date: assignment.dueDate || ''
      })
      .select()
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, assignment: data };
  } catch {
    return { ok: false, offline: true };
  }
}

export async function fetchCloudAssignmentByCode(code) {
  const client = await initSupabase();
  if (!client || !code) return null;
  try {
    const { data } = await client
      .from('teacher_assignments')
      .select('*')
      .eq('code', code)
      .maybeSingle();
    return data || null;
  } catch {
    return null;
  }
}

export async function submitCloudAssignment(payload) {
  const client = await initSupabase();
  if (!client) return { ok: false, offline: true };
  try {
    let assignmentUuid = payload.assignmentUuid || null;
    if (!assignmentUuid && payload.code) {
      const found = await fetchCloudAssignmentByCode(payload.code);
      assignmentUuid = found?.id || null;
    }
    if (!assignmentUuid) return { ok: false, reason: 'assignment_not_found' };

    const { error } = await client.from('assignment_submissions').insert({
      assignment_id: assignmentUuid,
      student_user_id: currentSessionUser?.id || null,
      student_name: payload.studentName,
      score: Number(payload.score || 0),
      total: Number(payload.total || 5),
      missed_questions: Array.isArray(payload.missedQuestions) ? payload.missedQuestions : []
    });
    return { ok: !error, error: error?.message };
  } catch {
    return { ok: false, offline: true };
  }
}

export async function fetchCloudSubmissionsByCodes(codes = []) {
  const client = await initSupabase();
  if (!client || !codes.length) return {};
  try {
    const { data: assignments } = await client
      .from('teacher_assignments')
      .select('id, code')
      .in('code', codes);
    if (!Array.isArray(assignments) || !assignments.length) return {};

    const idToCode = Object.fromEntries(assignments.map((a) => [a.id, a.code]));
    const { data: subs } = await client
      .from('assignment_submissions')
      .select('assignment_id, student_name, score, total, missed_questions, submitted_at')
      .in('assignment_id', Object.keys(idToCode))
      .order('submitted_at', { ascending: false });

    const byCode = {};
    for (const s of subs || []) {
      const code = idToCode[s.assignment_id];
      if (!code) continue;
      if (!byCode[code]) byCode[code] = [];
      byCode[code].push({
        studentName: s.student_name,
        score: s.score,
        total: s.total,
        missedQuestions: s.missed_questions || [],
        submittedAt: s.submitted_at
      });
    }
    return byCode;
  } catch {
    return {};
  }
}

/**
 * Statistiques temps réel pour le tableau de bord Admin.
 */
export async function fetchCloudAdminStats() {
  const client = await initSupabase();
  if (!client) return null;
  try {
    const [featRes, assignRes, subRes] = await Promise.all([
      client.from('featured_items').select('id', { count: 'exact', head: true }).eq('is_active', true),
      client.from('teacher_assignments').select('id', { count: 'exact', head: true }),
      client.from('assignment_submissions').select('id', { count: 'exact', head: true })
    ]);
    return {
      connected: true,
      userEmail: currentSessionUser?.email || '',
      featuredCount: featRes.count ?? 0,
      assignmentsCount: assignRes.count ?? 0,
      submissionsCount: subRes.count ?? 0
    };
  } catch {
    return null;
  }
}

// Keep unused key reference clean for tests
export { MOCK_EXAMS_KEY };
