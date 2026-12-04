import { renderIcon } from './icons.js';

export function renderBottomNav(store, currentRoute) {
  const classId = store.getState().profile.classId || '3eme';
  const items = [
    { label: 'Ma classe', href: `#/classe/${encodeURIComponent(classId)}`, match: '/classe', iconKey: 'graduation' },
    { label: 'Manuels', href: '#/recherche?cat=cours', match: 'cat=cours', iconKey: 'book' },
    { label: 'Vidéos', href: '#/recherche?cat=videos', match: 'cat=videos', iconKey: 'video' },
    { label: 'Révisions', href: '#/recherche?cat=fiches', match: 'cat=fiches', iconKey: 'checkSquare' },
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
