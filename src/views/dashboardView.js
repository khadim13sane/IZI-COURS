/**
 * Espace élève : tableau de bord de l'accueil connecté (#/app).
 * Tout vient de l'état local (progression, quiz, examens blancs) : aucune donnée inventée.
 */
import { renderIcon } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { escapeHtml } from '../utils/dom.js';
import { ANNALES_PAPERS } from '../data/annales.js';
import { isCloudPassActive, getPassRenewalInfo, formatPassDate, getCurrentUser } from '../lib/cloud.js';
import { isAdminBypassActive } from './adminView.js';
import { getExamCountdownInfo } from './homeView.js';

const SUBJECT_COLORS = {
  mathematiques: '#E85D44',
  'physique-chimie': '#06B6D4',
  francais: '#EAA835',
  histoire: '#334155',
  geographie: '#14B8A6',
  svt: '#22C55E',
  anglais: '#8B5CF6',
  philosophie: '#475569',
  economie: '#EAB308'
};

const SUBJECT_ICONS = {
  mathematiques: 'math',
  'physique-chimie': 'physics',
  francais: 'french',
  histoire: 'history',
  geographie: 'geography',
  svt: 'svt',
  anglais: 'english',
  philosophie: 'philosophy',
  economie: 'economy'
};

function greeting() {
  const h = Number(new Date().toLocaleString('fr-FR', { hour: 'numeric', hour12: false, timeZone: 'Africa/Dakar' }));
  return h >= 18 || h < 4 ? 'Bonsoir' : 'Bonjour';
}

function relativeDate(iso) {
  const then = new Date(iso);
  if (Number.isNaN(then.getTime())) return '';
  const days = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(then).setHours(0, 0, 0, 0)) / 86400000);
  const hm = then
    .toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Dakar' })
    .replace(':', 'h');
  if (days <= 0) return `Aujourd’hui, ${hm}`;
  if (days === 1) return `Hier, ${hm}`;
  if (days === 2) return `Avant-hier, ${hm}`;
  return `Il y a ${days} jours`;
}

function coursesOf(store, classId, subjectId) {
  return store.getLessonsByFilter({ classId, subjectId, categoryId: 'cours' });
}

function pickMission(store, classId, subjects) {
  const state = store.getState();
  const done = new Set(state.completedLessons || []);
  const lastLessonId = (state.activityLog || []).find((a) => a.lessonId)?.lessonId;
  const lastSubject = lastLessonId ? store.getLessonById(lastLessonId)?.subjectId : '';
  const ordered = [...subjects].sort((a, b) => (a.id === lastSubject ? -1 : b.id === lastSubject ? 1 : 0));
  for (const subj of ordered) {
    const next = coursesOf(store, classId, subj.id).find((l) => !done.has(l.id));
    if (next) return { lesson: next, subject: subj };
  }
  return null;
}

function activityRows(store) {
  const log = store.getState().activityLog || [];
  return log.slice(0, 3).map((a) => {
    const lesson = a.lessonId ? store.getLessonById(a.lessonId) : null;
    const title = lesson?.title || a.title || '';
    if (a.type === 'quiz') {
      return { icon: 'checkSquare', tone: 'coral', title: `Quiz — ${title}`, when: a.at, value: `${a.score}/${a.total}` };
    }
    if (a.type === 'exam') {
      return {
        icon: 'exercises',
        tone: 'sun',
        title: title || 'Examen blanc',
        when: a.at,
        value: a.score != null ? `${Number(a.score).toFixed(1).replace('.0', '')}/20` : ''
      };
    }
    return {
      icon: 'book',
      tone: 'sky',
      title: `${lesson?.chapter ? `${lesson.chapter} — ` : ''}${title}`,
      when: a.at,
      value: 'Terminé'
    };
  });
}

export function renderDashboardView(store) {
  const state = store.getState();
  const profile = state.profile || {};
  const cls = store.getClassById(profile.classId || '3eme') || state.classes[0];
  const subjects = (cls?.subjects || []).map((id) => store.getSubjectById(id)).filter(Boolean);
  const firstName = getCurrentUser()?.name?.split(' ')[0] || profile.firstName || '';
  const stats = store.getProgressStats(cls.id);
  const streak = store.getStreak();
  const countdown = getExamCountdownInfo(cls.id);
  const done = new Set(state.completedLessons || []);

  const subjectStats = subjects
    .map((subj) => {
      const courses = coursesOf(store, cls.id, subj.id);
      const total = courses.length;
      const seen = courses.filter((l) => done.has(l.id)).length;
      return { subj, total, seen, percent: total ? Math.round((seen / total) * 100) : 0 };
    })
    .filter((s) => s.total > 0);

  const mission = pickMission(store, cls.id, subjects);
  const weakest = [...subjectStats].sort((a, b) => a.percent - b.percent)[0];
  const rows = activityRows(store);

  const quizEntries = Object.values(state.quizScores || {});
  const quizPercents = quizEntries.map((q) => {
    const sc = q.bestScore ?? q.score ?? 0;
    const tot = q.bestTotal ?? q.total ?? 1;
    return tot > 0 ? (sc / tot) * 100 : 0;
  });
  const quizAvg = quizPercents.length ? Math.round(quizPercents.reduce((a, b) => a + b, 0) / quizPercents.length) : null;
  const activeDays = new Set(quizEntries.map((q) => (q.updatedAt ? String(q.updatedAt).slice(0, 10) : '')).filter(Boolean)).size;
  const doneCount = (state.completedLessons || []).length;
  const parentSummary = `Bilan Daradji de ${profile.firstName || firstName} (${cls.name}) : ${doneCount} leçon(s) terminée(s), moyenne quiz ${quizAvg != null ? `${quizAvg}%` : 'aucun quiz encore'}, ${activeDays} jour(s) actif(s).`;
  const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || firstName;

  const examName = countdown?.examName === 'BAC' ? 'Baccalauréat' : 'BFEM';
  const years = ANNALES_PAPERS.filter((p) => p.exam === examName)
    .map((p) => Number(p.year))
    .filter(Number.isFinite);
  const annalesRange = years.length ? `${Math.min(...years)} à ${Math.max(...years)}` : '';
  const annalesHref = countdown ? `#/classe/${encodeURIComponent(cls.id)}/annales` : '#/annales';

  const passActive = isCloudPassActive() || isAdminBypassActive();
  const renewal = getPassRenewalInfo();

  return `
    <div class="dash">
      <div class="dash-main">
        <header class="dash-top">
          <div>
            <p class="dash-hello">${greeting()},</p>
            <h1>Prêt(e) à réviser${firstName ? `, ${escapeHtml(firstName)}` : ''} ?</h1>
          </div>
          ${streak > 0 ? `<span class="dash-streak" title="Jours d’étude d’affilée">${renderIcon('sparkles', { size: 16 })} ${streak} j.</span>` : ''}
        </header>

        <div class="dash-grid">
          <section class="dash-mission">
            <span class="dash-kicker">${renderIcon('target', { size: 16 })} Mission du jour</span>
            ${
              mission
                ? `<h2>${escapeHtml(mission.lesson.title)}</h2>
                   <p class="dash-sub">${escapeHtml(mission.subject.name)}${mission.lesson.chapter ? ` · ${escapeHtml(mission.lesson.chapter)}` : ''}${mission.lesson.duration ? ` · ${escapeHtml(mission.lesson.duration)}` : ''}</p>
                   <div class="dash-actions">
                     <a class="dash-btn dash-btn--primary" href="#/lecon/${encodeURIComponent(mission.lesson.id)}">${renderIcon('play', { size: 16 })} Reprendre le cours</a>
                     ${mission.lesson.quiz?.length ? `<a class="dash-btn dash-btn--ghost" href="#/lecon/${encodeURIComponent(mission.lesson.id)}?vue=quiz">${renderIcon('checkSquare', { size: 16 })} Quiz rapide (${mission.lesson.quiz.length}Q)</a>` : ''}
                   </div>`
                : `<h2>Tout le programme est vu</h2><p class="dash-sub">Bravo ! Entraîne-toi maintenant sur les annales.</p>
                   <div class="dash-actions"><a class="dash-btn dash-btn--primary" href="${annalesHref}">Parcourir les annales</a></div>`
            }
          </section>

          <section class="dash-card dash-progress">
            <span class="dash-label">Progression</span>
            <div class="dash-ring" style="--p:${stats.percent};"><strong>${stats.percent}%</strong><small>global</small></div>
            <p class="dash-sub">${stats.completed} chapitre${stats.completed > 1 ? 's' : ''} vu${stats.completed > 1 ? 's' : ''} sur ${stats.total}</p>
          </section>

          <section class="dash-card dash-subjects">
            <div class="dash-card-head"><h2>Mes matières — ${escapeHtml(cls.name)}</h2><a href="#/classe/${encodeURIComponent(cls.id)}">Voir tout le programme</a></div>
            <div class="dash-subject-grid">
              ${subjectStats
                .map(({ subj, total, seen, percent }) => {
                  const color = SUBJECT_COLORS[subj.id] || '#EAA835';
                  return `
                  <a class="dash-subject" href="#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}">
                    <span class="dash-subject-top"><span class="dash-subject-icon" style="color:${color};">${renderIcon(SUBJECT_ICONS[subj.id] || 'book', { size: 18 })}</span><strong>${escapeHtml(subj.name)}</strong></span>
                    <span class="dash-bar"><i style="width:${percent}%;background:${color};"></i></span>
                    <span class="dash-subject-foot"><span>${seen}/${total} chapitres</span><b style="color:${color};">${percent}%</b></span>
                  </a>`;
                })
                .join('')}
            </div>
          </section>

          <section class="dash-card dash-activity">
            <h2>Activité récente</h2>
            ${
              rows.length
                ? rows
                    .map(
                      (r) => `
                  <div class="dash-row">
                    <span class="dash-row-icon dash-row-icon--${r.tone}">${renderIcon(r.icon, { size: 18 })}</span>
                    <span class="dash-row-text"><strong>${escapeHtml(r.title)}</strong><small>${escapeHtml(relativeDate(r.when))}</small></span>
                    <b>${escapeHtml(r.value)}</b>
                  </div>`
                    )
                    .join('')
                : '<p class="dash-sub">Rien pour l’instant. Termine un cours ou un quiz et il apparaîtra ici.</p>'
            }
          </section>

          <section class="dash-annales">
            <span class="dash-annales-icon">${renderIcon('books', { size: 22 })}</span>
            <div><strong>Annales ${examName === 'BFEM' ? 'BFEM' : 'BAC'}${annalesRange ? ` — ${annalesRange}` : ''}</strong><small>${passActive ? 'Corrigés détaillés inclus avec ton Pass Daradji' : 'Corrigés disponibles avec le Pass Daradji'}</small></div>
            <a class="dash-btn dash-btn--outline" href="${annalesHref}">Parcourir les annales</a>
          </section>

          <aside class="dash-side-col">
            ${
              weakest && weakest.percent < 100
                ? `<section class="dash-tip"><span class="dash-kicker dash-kicker--gold">${renderIcon('lightbulb', { size: 16 })} Conseil du prof</span>
                   <p>${escapeHtml(weakest.subj.name)} est ta matière la moins avancée (${weakest.percent}%). Passe 15 min par jour dessus cette semaine.</p></section>`
                : ''
            }
            ${
              passActive
                ? `<section class="dash-pass dash-pass--on"><h3>Pass Daradji actif</h3><p>${renewal.expiresAt ? `Valable jusqu’au ${escapeHtml(formatPassDate(renewal.expiresAt))}.` : 'Tous les corrigés sont débloqués.'}</p></section>`
                : `<section class="dash-pass"><h3>Débloque tous les corrigés</h3><p>Annales, corrections pas à pas, assistant IA.</p><a class="dash-btn dash-btn--primary dash-btn--block" href="#/tarifs">Voir le Pass Daradji</a></section>`
            }
            ${
              countdown
                ? `<section class="dash-exam"><span>Examen visé</span><strong>${escapeHtml(countdown.examName)}</strong><b>${countdown.daysLeft}</b><span>jours restants</span></section>`
                : ''
            }
            <div class="dash-profile">
              <span class="dash-avatar" aria-hidden="true">${escapeHtml((firstName || '?').charAt(0).toUpperCase())}</span>
              <span><strong>${escapeHtml(fullName)}</strong><small>${escapeHtml(cls.name)}</small></span>
            </div>
          </aside>
        </div>

        <section class="dash-parent" id="espace-parent-preview">
          <div class="dash-parent-head">
            <h2>${renderIcon('school', { size: 18 })} Espace Parent (bientôt · aperçu)</h2>
            <span class="dash-parent-badge">Réassurance famille</span>
          </div>
          <p class="dash-sub">Partage en un clic un résumé clair des progrès de l’élève sur WhatsApp avec ses parents ou son tuteur.</p>
          <div class="dash-parent-stats">
            <div><span>Leçons terminées</span><strong>${doneCount}</strong></div>
            <div><span>Moyenne aux quiz</span><strong>${quizAvg != null ? `${quizAvg}%` : '—'}</strong></div>
            <div><span>Jours actifs enregistrés</span><strong>${activeDays} jour${activeDays > 1 ? 's' : ''}</strong></div>
          </div>
          <div class="dash-actions">
            <a class="dash-btn dash-btn--primary" href="https://wa.me/?text=${encodeURIComponent(parentSummary)}" target="_blank" rel="noopener">Partager le bilan sur WhatsApp</a>
            <button type="button" class="dash-btn dash-btn--outline" id="dash-parent-copy" data-summary="${escapeHtml(parentSummary)}">Copier le résumé</button>
          </div>
        </section>
      </div>
    </div>`;
}

export function bindDashboardView(container) {
  const btn = container.querySelector('#dash-parent-copy');
  btn?.addEventListener('click', async () => {
    const txt = btn.dataset.summary || '';
    try {
      await navigator.clipboard.writeText(txt);
      showToast('Résumé parent copié, prêt à coller sur WhatsApp !');
    } catch {
      showToast(txt);
    }
  });
}
