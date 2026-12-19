/**
 * Composant réutilisable ClassSidebar — Barre latérale de navigation par classe
 * (6ème -> Terminale) sur toutes les pages internes : Matière, Leçon, TD, Exercices, Fiches, Annales.
 * - Largeur 260px sticky sur desktop avec défilement interne + bouton replier/déplier
 * - Accordéon des matières de la classe
 * - Tiroir glissant (drawer) sur mobile (< 1024px) via "Menu de la classe ([Classe])"
 */
import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';
import { METHODO_CLASSES } from '../data/methodoData.js';
import { ANNALES_PAPERS } from '../data/annales.js';
import { normalizeSubjectKey } from '../data/annales/index.js';

const SUBJECT_DOT_COLORS = {
  francais: '#E85D44',
  mathematiques: '#3B82F6',
  histoire: '#F59E0B',
  geographie: '#14B8A6',
  anglais: '#6366F1',
  'physique-chimie': '#8B5CF6',
  svt: '#10B981',
  philosophie: '#334155',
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

function countAnnalesForClassSubject(classId, subjectId) {
  if (classId !== '3eme' && classId !== 'terminale') return 0;
  const targetExam = classId === '3eme' ? 'BFEM' : 'Baccalauréat';
  const normTarget = normalizeSubjectKey(subjectId);
  return (ANNALES_PAPERS || []).filter(
    (p) =>
      String(p.exam || '').toUpperCase() === targetExam.toUpperCase() &&
      (!subjectId || normalizeSubjectKey(p.subjectSlug || p.subjectId) === normTarget)
  ).length;
}

export function renderClassSidebarShell(store, context, mainHtml) {
  const state = store.getState();
  const classId = context.classId || state.profile?.classId || '3eme';
  const cls = store.getClassById(classId) || store.getClassById('3eme');
  if (!cls) return mainHtml;

  const activeSubjectId = context.subjectId || '';
  const activeSection = context.activeSection || 'cours'; // 'cours' | 'exercices' | 'td' | 'fiches' | 'annales' | 'methodo'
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

        <div class="cs-body">
          <div class="cs-panel" data-cs-panel="matieres">
            ${subjectAccordionHtml}
          </div>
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
}
