import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderPwaInstallCard, bindPwaInstallCard } from '../components/pwaInstall.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';
import { isAdminMode } from './adminView.js';
import { syncLocalToSupabase } from '../lib/supabase.js';
import {
  getCurrentUser,
  signInWithEmail,
  signUpWithEmail,
  signOutCloud,
  resendVerification
} from '../lib/cloud.js';
import { openAuthModal } from '../components/authModal.js';

export function renderAccountView(store) {
  const state = store.getState();
  const { profile, classes, favorites, offlineIds, completedLessons, quizScores } = state;
  const globalStats = store.getProgressStats();
  const classStats = store.getProgressStats(profile.classId);
  const currentClass = store.getClassById(profile.classId);

  const favLessons = favorites.map((id) => store.getLessonById(id)).filter(Boolean);
  const offlineLessons = offlineIds.map((id) => store.getLessonById(id)).filter(Boolean);
  const totalOfflineKb = offlineLessons.reduce((sum, l) => sum + store.estimateLessonKb(l), 0);
  const isDataSaver = Boolean(state.dataSaver);
  const quizEntries = Object.entries(quizScores)
    .map(([id, data]) => ({ lesson: store.getLessonById(id), ...data }))
    .filter((entry) => entry.lesson);

  const quizAvgPercent = quizEntries.length
    ? Math.round(
        quizEntries.reduce((acc, q) => {
          const s = q.bestScore ?? q.score ?? 0;
          const t = q.bestTotal ?? q.total ?? 1;
          return acc + (t > 0 ? (s / t) * 100 : 0);
        }, 0) / quizEntries.length
      )
    : 0;
  const activeDaysCount = new Set(
    quizEntries
      .map((q) => (q.updatedAt ? String(q.updatedAt).slice(0, 10) : null))
      .filter(Boolean)
  ).size;
  const parentSummaryText = `Bilan Daradji de ${profile.firstName} (${currentClass?.name || profile.classId}) : ${completedLessons.length} leçon(s) terminée(s), moyenne quiz ${quizEntries.length ? `${quizAvgPercent}%` : 'aucun quiz encore'}, ${activeDaysCount} jour(s) actif(s).`;

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: 'Mon compte élève' }],
        { title: 'DaradjiSN — Mon compte élève', text: 'Suivi de progression et révisions sur DaradjiSN' }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <h1>Mon espace élève</h1>
            <p class="muted">Suis ta progression, gère tes favoris et tes ressources enregistrées hors connexion.</p>
          </div>
          <div class="cluster">
            <button type="button" id="reopen-onboarding-btn" class="btn btn-soft btn-sm">Changer de classe / objectif</button>
            ${isAdminMode() ? '<a href="#/admin" class="btn btn-outline btn-sm">Accéder à l’administration</a>' : ''}
          </div>
        </div>

        <article class="card" id="cloud-auth-card" style="margin-bottom:1.5rem;border:1.5px solid rgba(109, 40, 217, 0.2);">
          ${(() => {
            const cloudUser = getCurrentUser();
            if (cloudUser) {
              return `
                <div class="cluster" style="justify-content:space-between;align-items:center;">
                  <div class="stack-sm" style="gap:0.2rem;">
                    <div class="cluster">
                      <span class="badge badge-success">Synchronisation Cloud active</span>
                    </div>
                    <strong>Connecté : ${escapeHtml(cloudUser.email || 'Compte Daradji')}</strong>
                    <p class="muted" style="font-size:0.86rem;margin:0;">
                      Tes cours terminés, scores de quiz et TD débloqués sont sauvegardés sur ton compte.
                    </p>
                  </div>
                  <div class="cluster">
                    <button type="button" id="cloud-sync-now-btn" class="btn btn-soft btn-sm">Synchroniser maintenant</button>
                    <button type="button" id="cloud-signout-btn" class="btn btn-outline btn-sm">Déconnexion</button>
                  </div>
                </div>
              `;
            }
            return `
              <div class="stack-sm">
                <div class="cluster" style="justify-content:space-between;">
                  <strong>Sauvegarde Cloud (optionnelle)</strong>
                  <span class="badge badge-indigo">Mode invité hors ligne actif</span>
                </div>
                <p class="muted" style="font-size:0.88rem;margin:0;">
                  Connecte-toi ou crée un compte pour retrouver ta progression et ton Pass Daradji sur tous tes téléphones. Tes données locales seront fusionnées automatiquement.
                </p>
                <form id="cloud-auth-form" class="grid grid-3" style="margin-top:0.4rem;align-items:end;">
                  <div class="form-field">
                    <label for="cloud-email">Email</label>
                    <input id="cloud-email" name="email" type="email" class="input" required placeholder="eleve@exemple.sn" />
                  </div>
                  <div class="form-field">
                    <label for="cloud-password">Mot de passe</label>
                    <input id="cloud-password" name="password" type="password" class="input" required placeholder="10 caractères min." />
                  </div>
                  <div class="cluster">
                    <button type="submit" data-auth-action="signin" class="btn btn-primary btn-sm">Connexion</button>
                    <button type="button" id="cloud-signup-btn" class="btn btn-outline btn-sm">Créer un compte</button>
                  </div>
                </form>
              </div>
            `;
          })()}
        </article>

        <div class="grid grid-3" style="margin-bottom:1.5rem;">
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('chart', { size: 22 })}</div>
            <div>
              <div class="stat-value">${globalStats.percent}%</div>
              <div class="stat-label">${completedLessons.length} leçon${completedLessons.length > 1 ? 's' : ''} terminée${completedLessons.length > 1 ? 's' : ''}</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('star', { size: 22 })}</div>
            <div>
              <div class="stat-value">${favLessons.length} favori${favLessons.length > 1 ? 's' : ''}</div>
              <div class="stat-label">Contenus enregistrés</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" aria-hidden="true">${renderIcon('download', { size: 22 })}</div>
            <div>
              <div class="stat-value">${offlineLessons.length} hors ligne</div>
              <div class="stat-label">Disponibles sans connexion</div>
            </div>
          </div>
        </div>

        <div class="grid grid-2">
          <form id="profile-form" class="card">
            <h2>Profil de l’élève</h2>
            <div class="form-grid">
              <div class="grid grid-2">
                <div class="form-field">
                  <label for="prof-firstName">Prénom</label>
                  <input id="prof-firstName" name="firstName" class="input" value="${escapeHtml(profile.firstName)}" required />
                </div>
                <div class="form-field">
                  <label for="prof-lastName">Nom</label>
                  <input id="prof-lastName" name="lastName" class="input" value="${escapeHtml(profile.lastName)}" required />
                </div>
              </div>
              <div class="form-field">
                <label for="prof-school">Établissement (exemple)</label>
                <input id="prof-school" name="school" class="input" value="${escapeHtml(profile.school)}" />
              </div>
              <div class="grid grid-2">
                <div class="form-field">
                  <label for="prof-classId">Ma classe actuelle</label>
                  <select id="prof-classId" name="classId" class="select">
                    ${classes
                      .map((c) => `<option value="${escapeHtml(c.id)}" ${c.id === profile.classId ? 'selected' : ''}>${escapeHtml(c.name)} (${escapeHtml(c.cycle)})</option>`)
                      .join('')}
                  </select>
                </div>
                <div class="form-field">
                  <label for="prof-goal">Objectif d’examen</label>
                  <input id="prof-goal" name="examGoal" class="input" value="${escapeHtml(profile.examGoal)}" />
                </div>
              </div>
              <button type="submit" class="btn btn-primary">Enregistrer mon profil</button>
            </div>
          </form>

          <div class="card card-lavender">
            <h2>Progression en ${escapeHtml(currentClass?.name || profile.classId)}</h2>
            <p class="muted">Objectif affiché : <strong>${escapeHtml(profile.examGoal)}</strong></p>
            <div class="progress-track" style="margin-block:0.35rem;">
              <div class="progress-fill" style="width:${classStats.percent}%;"></div>
            </div>
            <p style="font-size:0.92rem;">${classStats.completed} sur ${classStats.total} ressources terminées dans ta classe (${classStats.percent}%).</p>

            <h3 style="margin-top:0.75rem;">Résultats récents aux quiz</h3>
            ${
              quizEntries.length
                ? `<ul style="margin:0;padding-left:1.2rem;display:grid;gap:0.4rem;">
                    ${quizEntries
                      .map(
                        (q) => `<li><a href="#/lecon/${encodeURIComponent(q.lesson.id)}">${escapeHtml(q.lesson.title)}</a> — <strong>${q.score}/${q.total}</strong></li>`
                      )
                      .join('')}
                  </ul>`
                : `<p class="muted" style="font-size:0.92rem;">Aucun quiz complété pour l’instant. Ouvre une leçon pour tester tes acquis !</p>`
            }
            <a href="#/classe/${encodeURIComponent(profile.classId)}" class="btn btn-soft" style="align-self:flex-start;margin-top:0.5rem;">
              Aller dans ma classe (${escapeHtml(currentClass?.name || '')})
            </a>
          </div>
        </div>

        <div class="grid grid-2" style="margin-top:1.5rem;">
          <section class="card">
            <h2 class="cluster" style="gap:0.5rem;">${renderIcon('star', { size: 20 })} <span>Mes favoris</span></h2>
            ${
              favLessons.length
                ? `<div class="stack-sm">
                    ${favLessons
                      .map(
                        (l) => `
                        <div class="cluster" style="justify-content:space-between;padding:0.65rem;border:1px solid var(--indigo-100);border-radius:var(--radius-sm);">
                          <a href="#/lecon/${encodeURIComponent(l.id)}" style="font-weight:700;">${escapeHtml(l.title)}</a>
                          <button type="button" class="btn btn-outline btn-sm remove-fav-btn" data-id="${escapeHtml(l.id)}">Retirer</button>
                        </div>
                      `
                      )
                      .join('')}
                  </div>`
                : `<p class="muted">Aucune ressource en favori pour le moment.</p>`
            }
          </section>

          <section class="card">
            <div class="cluster" style="justify-content:space-between;">
              <h2 class="cluster" style="gap:0.5rem;">${renderIcon('download', { size: 20 })} <span>Stockage hors ligne</span></h2>
              <span class="badge badge-indigo">Total : ~${totalOfflineKb} Ko</span>
            </div>
            ${
              offlineLessons.length
                ? `<div class="stack-sm">
                    ${offlineLessons
                      .map(
                        (l) => `
                        <div class="cluster" style="justify-content:space-between;padding:0.65rem;border:1px solid var(--indigo-100);border-radius:var(--radius-sm);">
                          <div style="min-width:0;flex:1;">
                            <a href="#/lecon/${encodeURIComponent(l.id)}" style="font-weight:700;display:block;">${escapeHtml(l.title)}</a>
                            <span class="muted" style="font-size:0.78rem;">~${store.estimateLessonKb(l)} Ko</span>
                          </div>
                          <button type="button" class="btn btn-outline btn-sm remove-offline-btn" data-id="${escapeHtml(l.id)}">Supprimer</button>
                        </div>
                      `
                      )
                      .join('')}
                    <button type="button" id="clear-all-offline-btn" class="btn btn-danger btn-sm" style="align-self:flex-start;">Tout nettoyer</button>
                  </div>`
                : `<p class="muted">Aucune leçon enregistrée hors connexion.</p>`
            }
            <hr style="border:none;border-top:1px solid var(--indigo-100);margin:0.5rem 0;" />
            <label class="cluster" style="justify-content:space-between;cursor:pointer;">
              <span>
                <strong style="display:block;font-size:0.92rem;">Mode Économiseur de data (3G)</strong>
                <span class="muted" style="font-size:0.82rem;">Désactive les animations et le préchargement média sur petites connexions.</span>
              </span>
              <input type="checkbox" id="data-saver-toggle" ${isDataSaver ? 'checked' : ''} style="width:20px;height:20px;accent-color:var(--coral-600);" />
            </label>
          </section>
        </div>

        ${renderPwaInstallCard()}

        <article class="card card-lavender" id="espace-parent-preview" style="margin-top:1.5rem;">
          <div class="cluster" style="justify-content:space-between;">
            <div class="cluster" style="gap:0.5rem;">
              ${renderIcon('school', { size: 20 })}
              <h2>Espace Parent (bientôt · aperçu)</h2>
            </div>
            <span class="badge badge-violet">Réassurance famille</span>
          </div>
          <p class="muted" style="font-size:0.92rem;">
            Partage en un clic un résumé clair des progrès de l’élève sur WhatsApp avec ses parents ou son tuteur.
          </p>
          <div class="quiz-summary-stats">
            <div class="quiz-stat-pill">
              <span class="muted">Leçons terminées</span>
              <strong>${completedLessons.length}</strong>
            </div>
            <div class="quiz-stat-pill">
              <span class="muted">Moyenne aux quiz</span>
              <strong>${quizEntries.length ? `${quizAvgPercent}%` : '—'}</strong>
            </div>
            <div class="quiz-stat-pill">
              <span class="muted">Jours actifs enregistrés</span>
              <strong>${activeDaysCount} jour${activeDaysCount > 1 ? 's' : ''}</strong>
            </div>
          </div>
          <div class="cluster">
            <a
              href="https://wa.me/?text=${encodeURIComponent(parentSummaryText)}"
              target="_blank"
              rel="noopener"
              class="btn btn-primary btn-sm"
              id="parent-whatsapp-share"
            >
              Partager le bilan sur WhatsApp
            </a>
            <button type="button" id="parent-copy-summary" class="btn btn-outline btn-sm" data-summary="${escapeHtml(parentSummaryText)}">
              Copier le résumé
            </button>
          </div>
        </article>
      </section>
    </div>
  `;
}

export function bindAccountView(container, store, rerender) {
  bindBreadcrumbShare(container, {
    title: 'DaradjiSN — Mon compte élève',
    text: 'Profil et progression sur DaradjiSN'
  });

  const form = container.querySelector('#profile-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    store.updateProfile({
      firstName: String(fd.get('firstName') || '').trim() || 'Élève',
      lastName: String(fd.get('lastName') || '').trim(),
      school: String(fd.get('school') || '').trim(),
      classId: String(fd.get('classId') || '3eme'),
      examGoal: String(fd.get('examGoal') || '').trim()
    });
    showToast('Profil élève mis à jour !');
    rerender();
  });

  container.querySelectorAll('.remove-fav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.toggleFavorite(btn.dataset.id);
      showToast('Retiré des favoris.');
      rerender();
    });
  });

  container.querySelectorAll('.remove-offline-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.toggleOffline(btn.dataset.id);
      showToast('Retiré du stockage hors connexion.');
      rerender();
    });
  });

  const copySummaryBtn = container.querySelector('#parent-copy-summary');
  copySummaryBtn?.addEventListener('click', async () => {
    const txt = copySummaryBtn.dataset.summary || '';
    try {
      await navigator.clipboard.writeText(txt);
      showToast('Résumé parent copié, prêt à coller sur WhatsApp !');
    } catch {
      showToast(txt);
    }
  });

  container.querySelector('#reopen-onboarding-btn')?.addEventListener('click', () => {
    if (typeof window !== 'undefined') {
      window.__darajiForceOnboarding = true;
    }
    rerender();
  });

  bindPwaInstallCard(container);

  container.querySelector('#clear-all-offline-btn')?.addEventListener('click', () => {
    store.clearOffline();
    showToast('Stockage hors ligne nettoyé.');
    rerender();
  });

  container.querySelector('#data-saver-toggle')?.addEventListener('change', () => {
    const active = store.toggleDataSaver();
    showToast(active ? 'Mode Économiseur de data activé.' : 'Mode Économiseur de data désactivé.');
  });

  const authForm = container.querySelector('#cloud-auth-form');
  authForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = String(authForm.querySelector('#cloud-email')?.value || '').trim();
    const password = String(authForm.querySelector('#cloud-password')?.value || '');
    const res = await signInWithEmail(email, password);
    if (!res.ok) {
      if (res.code === 'EMAIL_NOT_VERIFIED') {
        await resendVerification(email);
        openAuthModal({ verifyEmail: email, onSuccess: rerender });
        showToast('Ton email n’est pas encore vérifié : un nouveau code vient de t’être envoyé.');
        return;
      }
      showToast(res.error || 'Connexion impossible.');
      return;
    }
    await syncLocalToSupabase(store);
    showToast('Connecté ! Progression locale synchronisée.');
    rerender();
  });

  container.querySelector('#cloud-signup-btn')?.addEventListener('click', async () => {
    const email = String(container.querySelector('#cloud-email')?.value || '').trim();
    const password = String(container.querySelector('#cloud-password')?.value || '');
    if (!email || password.length < 10) {
      showToast('Entre un email valide et un mot de passe (10 caractères min.).');
      return;
    }
    const profileFirstName = store.getState().profile?.firstName || '';
    // « Awa » est le prénom d'exemple du profil invité : ne pas l'envoyer au serveur.
    const firstName = profileFirstName !== 'Awa' ? profileFirstName : '';
    const res = await signUpWithEmail(email, password, firstName);
    if (!res.ok) {
      showToast(res.error || 'Inscription impossible.');
      return;
    }
    openAuthModal({ verifyEmail: email, onSuccess: rerender });
    showToast('Compte créé. Saisis le code reçu par email pour l’activer.');
  });

  container.querySelector('#cloud-sync-now-btn')?.addEventListener('click', async () => {
    const res = await syncLocalToSupabase(store);
    showToast(res.synced ? 'Progression synchronisée sur le Cloud !' : 'Synchronisation indisponible hors connexion.');
  });

  container.querySelector('#cloud-signout-btn')?.addEventListener('click', async () => {
    await signOutCloud();
    showToast('Déconnecté (mode invité local actif).');
    rerender();
  });
}
