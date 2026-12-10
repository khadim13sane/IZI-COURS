import { renderLandingIcon } from './ui.js';

export function renderLandingFooter() {
  return `
    <footer class="ld-footer">
      <div class="ld-container ld-footer-inner">
        <div class="ld-brand-copy">
          <a href="#/" class="ld-brand" aria-label="Daraji">
            <span class="ld-brand-mark ld-brand-mark--sm" aria-hidden="true">
              ${renderLandingIcon('book', 16)}
            </span>
            <span class="ld-brand-name">Daraji</span>
          </a>
          <p class="ld-author-role" id="footer-copyright-admin" title="Double-clic : accès fondateur">
            © 2026 Daraji — Conçu avec fierté au Sénégal (SN)
          </p>
        </div>

        <nav class="ld-footer-nav" aria-label="Liens de pied de page">
          <a href="#/app" class="ld-footer-link">Classes</a>
          <a href="#/annales" class="ld-footer-link">Annales</a>
          <a href="#/tarifs" class="ld-footer-link">Tarifs</a>
          <a href="#/app?ancre=bloc-faq" class="ld-footer-link">FAQ</a>
          <a href="#/prof" class="ld-footer-link">Espace Prof</a>
          <a href="#/admin" id="footer-admin-link" class="ld-footer-link ld-footer-link--muted">Admin</a>
        </nav>
      </div>
    </footer>
  `;
}
