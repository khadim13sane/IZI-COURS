/**
 * Composant réutilisable ClassSidebar — Barre latérale de navigation par classe
 * (6ème -> Terminale) sur toutes les pages internes : Matière, Leçon, TD, Exercices, Fiches, Annales.
 * - Largeur 260px sticky sur desktop avec défilement interne + bouton replier/déplier
 * - Sélecteur 2 onglets sur page Leçon : "Matières" | "Plan du cours"
 * - Tiroir glissant (drawer) sur mobile (< 1024px) via "Menu de la classe ([Classe])"
 */
import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';
import { METHODO_CLASSES } from '../data/methodoData.js';
import { ANNALES_PAPERS } from '../data/annales.js';

const SUBJECT_DOT_COLORS = {
  francais: '#E04F33',
  mathematiques: '#3B82F6',
  histoire: '#F59E0B',
  geographie: '#14B8A6',
  anglais: '#6366F1',
  'physique-chimie': '#8B5CF6',
  svt: '#22C55E',
  philosophie: '#EC4899',
  economie: '#EAB308'
};

function isSidebarCollapsedPref() {
  try {
    return localStorage.getItem('daraji:sidebarCollapsed') === '1';
  } catch {
    return false;
  }
}

function setSidebarCollapsedPref(collapsed) {
  try {
    localStorage.setItem('daraji:sidebarCollapsed', collapsed ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}

function buildLessonOutlineItems(lesson) {
  if (!lesson) return [];
  const isHum = Boolean(
    lesson.template === 'humanities' || lesson.introduction || lesson.problematique || lesson.conclusion || lesson.vocabulaire?.length
  );
  const items = [
    { id: 'bloc-objectifs', label: isHum ? 'Ce que tu vas apprendre' : 'Objectifs & prérequis', level: 1 }
  ];
  if (lesson.introduction) items.push({ id: 'bloc-introduction', label: 'Introduction', level: 1 });
  if (lesson.problematique) items.push({ id: 'bloc-problematique', label: 'Problématique', level: 1 });
  if (Array.isArray(lesson.diagnosticQuiz) && lesson.diagnosticQuiz.length) {
    items.push({ id: 'bloc-diagnostic', label: 'Petit test de départ', level: 1 });
  }
  (lesson.sections || []).forEach((sec, secIdx) => {
    const secId = sec.id || `sec-${secIdx + 1}`;
    items.push({ id: secId, label: sec.title, level: 1 });
    (sec.subsections || []).forEach((sub, subIdx) => {
      const subId = sub.id || `${secId}-sub-${subIdx + 1}`;
      const num = sub.numero ? `${String(sub.numero).trim()} ` : '';
      const subTitle = String(sub.titre || sub.title || `Partie ${subIdx + 1}`).trim();
      items.push({ id: subId, label: `${num}${subTitle}`, level: 2 });
    });
  });
  if (lesson.conclusion) items.push({ id: 'bloc-conclusion', label: 'Conclusion', level: 1 });
  if (lesson.vocabulaire?.length) items.push({ id: 'bloc-vocabulaire', label: 'Vocabulaire', level: 1 });
  if (lesson.quiz?.length) items.push({ id: 'bloc-quiz', label: 'Quiz d’auto-évaluation', level: 1 });
  if (lesson.exercises?.length) items.push({ id: 'bloc-exercices', label: 'Exercices corrigés', level: 1 });
  items.push({ id: 'bloc-memo', label: 'Fiche mémo & lexique', level: 1 });
  items.push({ id: 'bloc-flashcards', label: 'Flashcards', level: 1 });
  return items;
}

function countAnnalesForClassSubject(classId, subjectId) {
  if (classId !== '3eme' && classId !== 'terminale') return 0;
  const targetExam = classId === '3eme' ? 'BFEM' : 'BAC';
  return (ANNALES_PAPERS || []).filter(
    (p) =>
      String(p.exam || '').toUpperCase() === targetExam &&
      (!subjectId || p.subjectId === subjectId)
  ).length;
}

export function renderClassSidebarShell(store, context, mainHtml) {
  const state = store.getState();
  const classId = context.classId || state.profile?.classId || '3eme';
  const cls = store.getClassById(classId) || store.getClassById('3eme');
  if (!cls) return mainHtml;

  const activeSubjectId = context.subjectId || '';
  const activeSection = context.activeSection || 'cours'; // 'cours' | 'exercices' | 'td' | 'fiches' | 'annales' | 'methodo'
  const lesson = context.lessonId ? store.getLessonById(context.lessonId) : null;
  const isLessonMode = Boolean(lesson);
  const isCollapsed = isSidebarCollapsedPref();
  const isExamClass = cls.id === '3eme' || cls.id === 'terminale';
  const hasMethodoClass = METHODO_CLASSES.some((m) => m.id === cls.id);

  const subjects = (cls.subjects || [])
    .map((sid) => store.getSubjectById(sid))
    .filter(Boolean);

  const subjectAccordionHtml = subjects
    .map((subj) => {
      const isExpanded = subj.id === activeSubjectId;
      const dotColor = SUBJECT_DOT_COLORS[subj.id] || '#EAA835';
      const coursCount = store.countResources(cls.id, subj.id, 'cours');
      const exCount = store.countResources(cls.id, subj.id, 'exercices');
      const tdCount = store.countResources(cls.id, subj.id, 'td');
      const fichesCount = store.countResources(cls.id, subj.id, 'fiches');
      const annalesCount = isExamClass ? countAnnalesForClassSubject(cls.id, subj.id) : 0;
      const showMethodo = hasMethodoClass && (subj.id === 'francais' || subj.id === 'philosophie');

      const subLinks = [
        {
          key: 'cours',
          icon: 'book',
          label: `Cours (${coursCount})`,
          href: `#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}`
        },
        {
          key: 'exercices',
          icon: 'exercises',
          label: `Exercices (${exCount})`,
          href: `#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}/exercices`
        },
        {
          key: 'td',
          icon: 'fiches',
          label: `TD (${tdCount})`,
          href: `#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}/td`
        },
        {
          key: 'fiches',
          icon: 'star',
          label: `Fiches de révision (${fichesCount})`,
          href: `#/classe/${encodeURIComponent(cls.id)}/${encodeURIComponent(subj.id)}/fiches`
        }
      ];

      if (isExamClass) {
        const examParam = cls.id === '3eme' ? 'BFEM' : 'Baccalauréat';
        subLinks.push({
          key: 'annales',
          icon: 'books',
          label: `Annales${annalesCount ? ` (${annalesCount})` : ''}`,
          href: `#/annales?exam=${encodeURIComponent(examParam)}&matiere=${encodeURIComponent(subj.id)}`
        });
      }

      if (showMethodo) {
        subLinks.push({
          key: 'methodo',
          icon: 'compass',
          label: 'Méthodo & Dissertations',
          href: `#/methodo?classe=${encodeURIComponent(cls.id)}`
        });
      }

      return `
        <div class="cs-subject-group ${isExpanded ? 'is-open' : ''}" data-cs-subject="${escapeHtml(subj.id)}">
          <button
            type="button"
            class="cs-subject-trigger ${isExpanded ? 'is-active' : ''}"
            aria-expanded="${isExpanded ? 'true' : 'false'}"
            data-cs-toggle="${escapeHtml(subj.id)}"
          >
            <span class="cs-subject-trigger-left">
              <span class="cs-dot" style="background:${dotColor};" aria-hidden="true"></span>
              <span class="cs-subject-label">${escapeHtml(subj.name)}</span>
            </span>
            <span class="cs-chevron" aria-hidden="true">${renderIcon('chevronRight', { size: 14 })}</span>
          </button>
          <div class="cs-sublinks-wrap" ${isExpanded ? '' : 'hidden'}>
            <ul class="cs-sublinks">
              ${subLinks
                .map((lnk) => {
                  const isCurrent = isExpanded && activeSection === lnk.key;
                  return `
                    <li>
                      <a href="${lnk.href}" class="cs-sublink ${isCurrent ? 'is-current' : ''}">
                        ${renderIcon(lnk.icon, { size: 14 })}
                        <span>${escapeHtml(lnk.label)}</span>
                      </a>
                    </li>
                  `;
                })
                .join('')}
            </ul>
          </div>
        </div>
      `;
    })
    .join('');

  // Onglet "Plan du cours" (uniquement quand on est dans une leçon)
  let lessonPlanHtml = '';
  if (isLessonMode) {
    const outlineItems = buildLessonOutlineItems(lesson);
    const siblingLessons = store.getLessonsByFilter({ classId: lesson.classId, subjectId: lesson.subjectId });
    lessonPlanHtml = `
      <div class="cs-plan-section">
        <p class="cs-plan-heading">Sommaire du chapitre</p>
        <ul class="cs-outline-list" id="cs-lesson-outline">
          ${outlineItems
            .map(
              (item, idx) => `
            <li class="${item.level === 2 ? 'cs-outline-item--sub' : ''}">
              <a
                href="#${escapeHtml(item.id)}"
                class="cs-outline-link ${item.level === 2 ? 'cs-outline-link--sub' : ''} ${idx === 0 ? 'is-active' : ''}"
                data-toc-target="${escapeHtml(item.id)}"
              >
                ${escapeHtml(item.label)}
              </a>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
      ${
        siblingLessons.length > 1
          ? `<div class="cs-plan-section cs-chapters-section">
              <p class="cs-plan-heading">Chapitres de la matière (${siblingLessons.length})</p>
              <ul class="cs-chapters-list">
                ${siblingLessons
                  .map(
                    (l, idx) => `
                  <li>
                    <a
                      href="#/lecon/${encodeURIComponent(l.id)}"
                      class="cs-chapter-link ${l.id === lesson.id ? 'is-current' : ''}"
                    >
                      <span class="cs-chapter-num">${idx + 1}.</span>
                      <span>${escapeHtml(l.title)}</span>
                    </a>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>`
          : ''
      }
    `;
  }

  return `
    <div class="class-workspace-shell ${isCollapsed ? 'is-sidebar-collapsed' : ''}" id="class-workspace-shell">
      <!-- Barre mobile (< 1024px) -->
      <div class="cs-mobile-topbar">
        <button type="button" class="cs-mobile-open-btn" id="cs-mobile-open-btn" aria-expanded="false" aria-controls="class-sidebar-nav">
          ${renderIcon('list', { size: 17 })}
          <span>Menu de la classe (${escapeHtml(cls.name)})</span>
        </button>
      </div>

      <!-- Fond assombri mobile -->
      <div class="cs-backdrop" id="cs-backdrop" hidden></div>

      <!-- Barre latérale gauche (sticky desktop / drawer mobile) -->
      <aside class="class-sidebar" id="class-sidebar-nav" aria-label="Navigation de la classe ${escapeHtml(cls.name)}">
        <div class="cs-header">
          <div class="cs-header-top">
            <strong class="cs-class-title">${escapeHtml(cls.name)}</strong>
            <button
              type="button"
              class="cs-collapse-btn"
              id="cs-desktop-collapse-btn"
              aria-label="Replier la barre latérale"
              title="Replier la barre latérale"
            >
              ${renderIcon('chevronLeft', { size: 16 })}
            </button>
            <button
              type="button"
              class="cs-mobile-close-btn"
              id="cs-mobile-close-btn"
              aria-label="Fermer le menu de la classe"
            >
              ×
            </button>
          </div>
          <a href="#/classe/${encodeURIComponent(cls.id)}" class="cs-all-class-link">Voir toute la classe</a>
        </div>

        ${
          isLessonMode
            ? `<div class="cs-tabs" role="tablist" aria-label="Navigation latérale">
                <button type="button" class="cs-tab-btn" role="tab" aria-selected="false" data-cs-tab="matieres">Matières</button>
                <button type="button" class="cs-tab-btn is-active" role="tab" aria-selected="true" data-cs-tab="plan">Plan du cours</button>
              </div>`
            : ''
        }

        <div class="cs-body">
          <div class="cs-panel" data-cs-panel="matieres" ${isLessonMode ? 'hidden' : ''}>
            ${subjectAccordionHtml}
          </div>
          ${
            isLessonMode
              ? `<div class="cs-panel" data-cs-panel="plan">
                  ${lessonPlanHtml}
                </div>`
              : ''
          }
        </div>
      </aside>

      <!-- Bouton discret pour rouvrir la barre sur desktop quand repliée -->
      <button
        type="button"
        class="cs-desktop-expand-btn"
        id="cs-desktop-expand-btn"
        aria-label="Afficher la barre latérale de la classe"
        title="Afficher le menu de la classe"
      >
        ${renderIcon('list', { size: 16 })}
        <span>${escapeHtml(cls.name)}</span>
      </button>

      <!-- Contenu principal -->
      <div class="class-workspace-main">
        ${mainHtml}
      </div>
    </div>
  `;
}

export function bindClassSidebar(root) {
  const shell = root.querySelector('#class-workspace-shell');
  const sidebar = root.querySelector('#class-sidebar-nav');
  if (!shell || !sidebar) return;

  const backdrop = root.querySelector('#cs-backdrop');
  const mobileOpenBtn = root.querySelector('#cs-mobile-open-btn');
  const mobileCloseBtn = root.querySelector('#cs-mobile-close-btn');
  const collapseBtn = root.querySelector('#cs-desktop-collapse-btn');
  const expandBtn = root.querySelector('#cs-desktop-expand-btn');

  const closeMobileDrawer = () => {
    sidebar.classList.remove('is-mobile-open');
    if (backdrop) backdrop.hidden = true;
    mobileOpenBtn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('cs-drawer-locked');
  };

  const openMobileDrawer = () => {
    sidebar.classList.add('is-mobile-open');
    if (backdrop) backdrop.hidden = false;
    mobileOpenBtn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('cs-drawer-locked');
  };

  mobileOpenBtn?.addEventListener('click', openMobileDrawer);
  mobileCloseBtn?.addEventListener('click', closeMobileDrawer);
  backdrop?.addEventListener('click', closeMobileDrawer);

  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('is-mobile-open')) {
        closeMobileDrawer();
      }
    },
    { passive: true }
  );

  // Fermer automatiquement le tiroir mobile lors d'un clic sur un lien
  sidebar.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link) {
      closeMobileDrawer();
    }
  });

  // Replier / déplier sur desktop
  collapseBtn?.addEventListener('click', () => {
    shell.classList.add('is-sidebar-collapsed');
    setSidebarCollapsedPref(true);
  });

  expandBtn?.addEventListener('click', () => {
    shell.classList.remove('is-sidebar-collapsed');
    setSidebarCollapsedPref(false);
  });

  // Accordéon des matières
  sidebar.querySelectorAll('[data-cs-toggle]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const group = trigger.closest('.cs-subject-group');
      const wrap = group?.querySelector('.cs-sublinks-wrap');
      if (!group || !wrap) return;
      const willOpen = !group.classList.contains('is-open');
      group.classList.toggle('is-open', willOpen);
      wrap.hidden = !willOpen;
      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  // Sélecteur 2 onglets (Matières | Plan du cours)
  const tabBtns = [...sidebar.querySelectorAll('[data-cs-tab]')];
  const panels = [...sidebar.querySelectorAll('[data-cs-panel]')];
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.csTab;
      tabBtns.forEach((b) => {
        const active = b.dataset.csTab === target;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach((p) => {
        p.hidden = p.dataset.csPanel !== target;
      });
    });
  });

  // Scroll fluide + surbrillance active pour le Plan du cours dans la sidebar
  const outlineLinks = [...sidebar.querySelectorAll('#cs-lesson-outline .cs-outline-link[data-toc-target]')];
  const setActiveOutline = (activeId) => {
    outlineLinks.forEach((lnk) => {
      const match = lnk.dataset.tocTarget === activeId;
      lnk.classList.toggle('is-active', match);
    });
  };

  outlineLinks.forEach((lnk) => {
    lnk.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = lnk.dataset.tocTarget;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveOutline(targetId);
      }
    });
  });

  if (typeof IntersectionObserver !== 'undefined' && outlineLinks.length) {
    const observed = outlineLinks.map((l) => document.getElementById(l.dataset.tocTarget)).filter(Boolean);
    const outlineEl = sidebar.querySelector('#cs-lesson-outline');
    const obs = new IntersectionObserver(
      (entries) => {
        if (outlineEl && !document.body.contains(outlineEl)) {
          obs.disconnect();
          return;
        }
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActiveOutline(visible[0].target.id);
        }
      },
      { rootMargin: '-12% 0px -68% 0px', threshold: 0.01 }
    );
    observed.forEach((el) => obs.observe(el));
  }
}
