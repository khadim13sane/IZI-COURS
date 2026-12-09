/**
 * Client Supabase léger (ES Module natif, zéro bundler) pour Daraji.
 * - Fonctionne silencieusement en mode invité / hors connexion si non configuré.
 * - Synchronise les données localStorage existantes dès que l'élève se connecte.
 */

const TD_PROGRESS_KEY = 'daraji_td_progress_v1';

let supabaseClient = null;
let cachedConfig = null;
let initPromise = null;
let currentSessionUser = null;

async function loadPublicConfig() {
  if (cachedConfig) return cachedConfig;

  if (typeof window !== 'undefined' && window.__DARAJI_CONFIG__) {
    cachedConfig = window.__DARAJI_CONFIG__;
    return cachedConfig;
  }

  if (typeof fetch !== 'function' || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
    cachedConfig = { supabaseUrl: '', supabaseAnonKey: '', aiEnabled: false, paymentsEnabled: false };
    return cachedConfig;
  }

  try {
    const res = await fetch('/api/config', { method: 'GET', cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      cachedConfig = {
        supabaseUrl: String(data.supabaseUrl || ''),
        supabaseAnonKey: String(data.supabaseAnonKey || ''),
        aiEnabled: Boolean(data.aiEnabled),
        paymentsEnabled: Boolean(data.paymentsEnabled)
      };
      return cachedConfig;
    }
  } catch {
    // En mode statique local (python http.server / hors ligne), /api/config n'existe pas : repli silencieux
  }

  cachedConfig = { supabaseUrl: '', supabaseAnonKey: '', aiEnabled: false, paymentsEnabled: false };
  return cachedConfig;
}

export async function initSupabase() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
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
      supabaseClient.auth.onAuthStateChange((_event, session) => {
        currentSessionUser = session?.user || null;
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

export async function getAccessToken() {
  if (!supabaseClient) return '';
  try {
    const { data } = await supabaseClient.auth.getSession();
    return data?.session?.access_token || '';
  } catch {
    return '';
  }
}

export async function signUpWithEmail(email, password) {
  const client = await initSupabase();
  if (!client) {
    return { ok: false, error: 'Synchronisation cloud non configurée (mode invité local actif).' };
  }
  const { data, error } = await client.auth.signUp({ email, password });
  if (error) return { ok: false, error: error.message };
  currentSessionUser = data?.user || null;
  return { ok: true, user: currentSessionUser };
}

export async function signInWithEmail(email, password) {
  const client = await initSupabase();
  if (!client) {
    return { ok: false, error: 'Synchronisation cloud non configurée (mode invité local actif).' };
  }
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, error: error.message };
  currentSessionUser = data?.user || null;
  return { ok: true, user: currentSessionUser };
}

export async function signOutCloud() {
  if (!supabaseClient) return { ok: true };
  await supabaseClient.auth.signOut();
  currentSessionUser = null;
  return { ok: true };
}

/**
 * Synchronise silencieusement les données localStorage existantes vers Supabase
 * dès qu'un élève est authentifié, sans jamais casser le mode hors connexion.
 */
export async function syncLocalToSupabase(store) {
  const client = await initSupabase();
  if (!client) return { synced: false, reason: 'unconfigured' };

  const { data: userData } = await client.auth.getUser();
  const user = userData?.user;
  if (!user) return { synced: false, reason: 'guest' };
  currentSessionUser = user;

  const state = store.getState();
  const profile = state.profile || {};

  try {
    // 1. Profil élève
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
        xp: Number(state.xp) || 0,
        data_saver: Boolean(state.dataSaver)
      },
      { onConflict: 'user_id' }
    );

    // 2. Progression leçons, favoris & scores quiz
    const lessonIds = new Set([
      ...(state.completedLessons || []),
      ...(state.favorites || []),
      ...Object.keys(state.quizScores || {})
    ]);
    if (lessonIds.size > 0) {
      const rows = [...lessonIds].map((lessonId) => {
        const q = state.quizScores?.[lessonId];
        return {
          user_id: user.id,
          lesson_id: lessonId,
          completed: (state.completedLessons || []).includes(lessonId),
          is_favorite: (state.favorites || []).includes(lessonId),
          best_quiz_score: q ? Number(q.bestScore ?? q.score ?? 0) : null,
          best_quiz_total: q && Number(q.bestTotal ?? q.total) > 0 ? Number(q.bestTotal ?? q.total) : null
        };
      });
      await client.from('lesson_progress').upsert(rows, { onConflict: 'user_id,lesson_id' });
    }

    // 3. Progression TD (corrigés débloqués + brouillons)
    let tdMap = {};
    try {
      const rawTd = typeof localStorage !== 'undefined' ? localStorage.getItem(TD_PROGRESS_KEY) : '';
      if (rawTd) tdMap = JSON.parse(rawTd) || {};
    } catch {
      tdMap = {};
    }
    const tdRows = Object.entries(tdMap).map(([tdId, data]) => ({
      user_id: user.id,
      td_id: tdId,
      completed_exercises: Array.isArray(data?.completed) ? data.completed.map(Number) : [],
      drafts: data?.drafts && typeof data.drafts === 'object' ? data.drafts : {}
    }));
    if (tdRows.length > 0) {
      await client.from('td_progress').upsert(tdRows, { onConflict: 'user_id,td_id' });
    }

    return { synced: true };
  } catch {
    return { synced: false, reason: 'network_error' };
  }
}

export async function fetchActiveSubscription() {
  const client = await initSupabase();
  if (!client || !currentSessionUser) return null;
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
    return data || null;
  } catch {
    return null;
  }
}
