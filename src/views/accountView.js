import { renderBreadcrumb, bindBreadcrumbShare } from '../components/breadcrumb.js';
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';

export function renderAccountView(store) {
  const state = store.getState();
  const { profile, classes, favorites, offlineIds, completedLessons, quizScores } = state;
  const globalStats = store.getProgressStats();
  const classStats = store.getProgressStats(profile.classId);
  const currentClass = store.getClassById(profile.classId);

  const favLessons = favorites.map((id) => store.getLessonById(id)).filter(Boolean);
  const offlineLessons = offlineIds.map((id) => store.getLessonById(id)).filter(Boolean);
  const quizEntries = Object.entries(quizScores)
    .map(([id, data]) => ({ lesson: store.getLessonById(id), ...data }))
    .filter((entry) => entry.lesson);

  return `
    <div class="container">
      ${renderBreadcrumb(
        [{ label: 'Accueil', href: '#/' }, { label: 'Mon compte élève' }],
        { title: 'Daraji — Mon compte élève', text: 'Suivi de progression et révisions sur Daraji' }
      )}

      <section class="section" style="padding-top:0.75rem;">
        <div class="section-header section-header-row">
          <div>
            <h1>Mon espace élève</h1>
            <p class="muted">Suis ta progression, gère tes favoris et tes ressources enregistrées hors connexion.</p>
          </div>
          <a href="#/admin" class="btn btn-outline btn-sm">Accéder à l’administration</a>
        </div>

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
            <h2 class="cluster" style="gap:0.5rem;">${renderIcon('download', { size: 20 })} <span>Contenus disponibles hors connexion</span></h2>
            ${
              offlineLessons.length
                ? `<div class="stack-sm">
                    ${offlineLessons
                      .map(
                        (l) => `
                        <div class="cluster" style="justify-content:space-between;padding:0.65rem;border:1px solid var(--indigo-100);border-radius:var(--radius-sm);">
                          <a href="#/lecon/${encodeURIComponent(l.id)}" style="font-weight:700;">${escapeHtml(l.title)}</a>
                          <button type="button" class="btn btn-outline btn-sm remove-offline-btn" data-id="${escapeHtml(l.id)}">Supprimer</button>
                        </div>
                      `
                      )
                      .join('')}
                  </div>`
                : `<p class="muted">Aucune leçon enregistrée hors connexion.</p>`
            }
          </section>
        </div>
      </section>
    </div>
  `;
}

export function bindAccountView(container, store, rerender) {
  bindBreadcrumbShare(container, {
    title: 'Daraji — Mon compte élève',
    text: 'Profil et progression sur Daraji'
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
}
