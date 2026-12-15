/**
 * Composant réutilisable SvtDiagram — Schémas légendés pour les cours de SVT (6ème -> Terminale)
 * Supporte :
 *  - type: "svg" (schéma vectoriel responsive avec pastilles numérotées)
 *  - type: "image" (image anatomique/scientifique haute qualité dans assets/svt/...)
 *  - Mode Entraînement « Schéma muet » (masquer / réafficher les légendes)
 *  - Zoom plein écran au clic (particulièrement confortable sur mobile 375px)
 */

import { escapeHtml } from '../utils/dom.js';
import { renderIcon } from './icons.js';

function sanitizeImagePath(rawPath) {
  const value = String(rawPath || '').trim();
  if (!value) return '';
  if (/^(assets\/|\.\/assets\/|\/assets\/|https?:\/\/|data:image\/)/i.test(value)) {
    return value;
  }
  return '';
}

function renderLegendItems(legende) {
  if (!Array.isArray(legende) || !legende.length) return '';

  const parts = [];
  let currentGroup = '';

  legende.forEach((item, idx) => {
    if (!item) return;
    const num = escapeHtml(String(item.num ?? idx + 1));
    const label = escapeHtml(String(item.label || item.texte || '').trim());
    const group = String(item.group || item.groupe || '').trim();

    if (group && group !== currentGroup) {
      currentGroup = group;
      if (parts.length) {
        parts.push('<span class="svt-legend-sep" aria-hidden="true">. </span>');
      }
      parts.push(`<span class="svt-legend-group">${escapeHtml(group)} : </span>`);
    } else if (parts.length) {
      parts.push('<span class="svt-legend-dot" aria-hidden="true"> · </span>');
    }

    parts.push(
      `<span class="svt-legend-entry"><strong class="svt-legend-num">${num}</strong> <span class="svt-legend-label">${label}</span></span>`
    );
  });

  return `
    <p class="svt-diagram-legend" aria-live="polite">
      <span class="svt-legend-prefix">Légende : </span>${parts.join('')}.
    </p>
  `;
}

export function renderSvtDiagram(schema, idx = 0) {
  if (!schema || typeof schema !== 'object') return '';

  const id = escapeHtml(String(schema.id || `svt-schema-${idx + 1}`));
  const titre = escapeHtml(String(schema.titre || schema.title || 'Schéma scientifique'));
  const type = schema.type === 'image' ? 'image' : 'svg';
  const imgSrc = type === 'image' ? sanitizeImagePath(schema.imagePath || schema.src) : '';
  const svgCode = type === 'svg' ? String(schema.svgCode || '').trim() : '';
  const legende = Array.isArray(schema.legende) ? schema.legende : [];

  if (type === 'image' && !imgSrc) return '';
  if (type === 'svg' && !svgCode) return '';

  const visualHtml =
    type === 'image'
      ? `<img src="${escapeHtml(imgSrc)}" alt="${titre}" class="svt-diagram-img" loading="lazy" />`
      : `<div class="svt-diagram-svg-wrap">${svgCode}</div>`;

  return `
    <figure class="svt-diagram-block" data-svt-diagram="${id}">
      <div class="svt-diagram-card">
        <div
          class="svt-diagram-stage"
          role="button"
          tabindex="0"
          data-svt-zoom-trigger
          aria-label="Agrandir le schéma : ${titre}"
          title="Cliquer pour agrandir"
        >
          ${visualHtml}
        </div>
        <figcaption class="svt-diagram-titlebar">${titre}</figcaption>
      </div>

      ${renderLegendItems(legende)}

      <div class="svt-diagram-actions">
        ${
          legende.length
            ? `<button
                type="button"
                class="svt-diagram-btn"
                data-svt-blind-toggle
                aria-pressed="false"
              >
                <span class="svt-btn-icon-show">${renderIcon('eye-off', { size: 14 })}</span>
                <span class="svt-btn-icon-hide" hidden>${renderIcon('eye', { size: 14 })}</span>
                <span class="svt-btn-label">Masquer les légendes</span>
              </button>`
            : ''
        }
        <button
          type="button"
          class="svt-diagram-btn"
          data-svt-zoom-trigger
          aria-label="Afficher en plein écran : ${titre}"
        >
          ${renderIcon('maximize', { size: 14 })}
          <span>Agrandir</span>
        </button>
      </div>
    </figure>
  `;
}

function ensureLightbox() {
  let modal = document.getElementById('svt-diagram-lightbox');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'svt-diagram-lightbox';
  modal.className = 'svt-lightbox';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Aperçu agrandi du schéma SVT');
  modal.innerHTML = `
    <div class="svt-lightbox-backdrop" data-svt-lightbox-close></div>
    <div class="svt-lightbox-dialog">
      <div class="svt-lightbox-header">
        <strong class="svt-lightbox-title" id="svt-lightbox-title"></strong>
        <button type="button" class="svt-lightbox-close" data-svt-lightbox-close aria-label="Fermer l’aperçu">
          ${renderIcon('close', { size: 18 })}
          <span>Fermer</span>
        </button>
      </div>
      <div class="svt-lightbox-body" id="svt-lightbox-body"></div>
      <div class="svt-lightbox-legend" id="svt-lightbox-legend"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove('svt-lightbox-open');
  };

  modal.querySelectorAll('[data-svt-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  return modal;
}

export function bindSvtDiagrams(container) {
  if (!container) return;

  container.querySelectorAll('[data-svt-diagram]').forEach((figure) => {
    const blindBtn = figure.querySelector('[data-svt-blind-toggle]');
    if (blindBtn) {
      blindBtn.addEventListener('click', () => {
        const nextBlind = !figure.classList.contains('is-blind-mode');
        figure.classList.toggle('is-blind-mode', nextBlind);
        blindBtn.setAttribute('aria-pressed', String(nextBlind));
        const labelEl = blindBtn.querySelector('.svt-btn-label');
        const iconShow = blindBtn.querySelector('.svt-btn-icon-show');
        const iconHide = blindBtn.querySelector('.svt-btn-icon-hide');
        if (labelEl) {
          labelEl.textContent = nextBlind ? 'Afficher les légendes' : 'Masquer les légendes';
        }
        if (iconShow) iconShow.hidden = nextBlind;
        if (iconHide) iconHide.hidden = !nextBlind;
      });
    }

    const openZoom = () => {
      const modal = ensureLightbox();
      const titleEl = modal.querySelector('#svt-lightbox-title');
      const bodyEl = modal.querySelector('#svt-lightbox-body');
      const legendEl = modal.querySelector('#svt-lightbox-legend');
      const stage = figure.querySelector('.svt-diagram-stage');
      const caption = figure.querySelector('.svt-diagram-titlebar');
      const legend = figure.querySelector('.svt-diagram-legend');

      if (titleEl) titleEl.textContent = caption ? caption.textContent : 'Schéma SVT';
      if (bodyEl && stage) {
        bodyEl.innerHTML = stage.innerHTML;
        bodyEl.classList.toggle('is-blind-mode', figure.classList.contains('is-blind-mode'));
      }
      if (legendEl) {
        legendEl.innerHTML = legend ? legend.outerHTML : '';
        legendEl.classList.toggle('is-blind-mode', figure.classList.contains('is-blind-mode'));
      }
      modal.hidden = false;
      document.body.classList.add('svt-lightbox-open');
    };

    figure.querySelectorAll('[data-svt-zoom-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', openZoom);
      if (trigger.getAttribute('role') === 'button') {
        trigger.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openZoom();
          }
        });
      }
    });
  });
}
