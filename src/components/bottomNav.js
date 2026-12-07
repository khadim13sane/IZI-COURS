import { renderIcon } from './icons.js';

export function renderBottomNav(store, currentRoute) {
  const classId = store.getState().profile.classId || '3eme';
  const items = [
    { label: 'Ma classe', href: `#/classe/${encodeURIComponent(classId)}`, match: '/classe', iconKey: 'graduation' },
    { label: 'Ressources', href: '#/recherche', match: '/recherche', iconKey: 'book' },
    { label: 'Tarifs', href: '#/?ancre=bloc-tarifs', match: 'bloc-tarifs', iconKey: 'tag' },
    { label: 'FAQ', href: '#/?ancre=bloc-faq', match: 'bloc-faq', iconKey: 'philosophy' },
    { label: 'Compte', href: '#/compte', match: '/compte', iconKey: 'user' }
  ];

  return `
    <nav class="mobile-bottom-nav" aria-label="Navigation rapide mobile">
      ${items
        .map((item) => {
          const active = currentRoute.includes(item.match);
          return `
            <a href="${item.href}" class="mobile-nav-item ${active ? 'is-active' : ''}" ${active ? 'aria-current="page"' : ''}>
              ${renderIcon(item.iconKey, { size: 20 })}
              <span>${item.label}</span>
            </a>
          `;
        })
        .join('')}
    </nav>
  `;
}
