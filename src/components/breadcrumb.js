import { escapeHtml, shareCurrentPage } from '../utils/dom.js';
import { renderIcon } from './icons.js';
import { showToast } from './toast.js';

export function renderBreadcrumb(items = [], shareMeta = null) {
  const trailHtml = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      const sep = idx > 0 ? '<span aria-hidden="true">/</span>' : '';
      if (isLast || !item.href) {
        return `${sep}<span ${isLast ? 'aria-current="page"' : ''}>${escapeHtml(item.label)}</span>`;
      }
      return `${sep}<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`;
    })
    .join('');

  return `
    <div class="page-topbar">
      <nav class="breadcrumb" aria-label="Fil d'Ariane">
        ${trailHtml}
      </nav>
      ${
        shareMeta
          ? `<button type="button" class="btn btn-outline btn-sm" id="page-share-btn" aria-label="Partager cette page">
              ${renderIcon('share', { size: 16 })}
              <span>Partager</span>
            </button>`
          : ''
      }
    </div>
  `;
}

export function bindBreadcrumbShare(container, shareMeta) {
  const btn = container.querySelector('#page-share-btn');
  if (!btn || !shareMeta) return;
  btn.addEventListener('click', () => {
    shareCurrentPage({
      title: shareMeta.title,
      text: shareMeta.text,
      onSuccess: (msg) => showToast(msg)
    });
  });
}
