import { renderDarajiLogoSvg } from './ui.js';

export function renderLandingFooter() {
  return `
    <footer class="ld-footer">
      <div class="ld-container ld-footer-inner">
        <div class="ld-brand-copy">
          <a href="#/" class="ld-brand" aria-label="Daraji">
            ${renderDarajiLogoSvg(32)}
            <span class="ld-brand-copy">
              <span class="ld-brand-name">Daraji</span>
              <span class="ld-brand-sub">COLLÈGE &amp; LYCÉE · SN</span>
            </span>
          </a>
          <p class="ld-author-role" id="footer-copyright-admin" title="© 2026 Daraji">
            © 2026 Daraji — Conçu avec fierté au Sénégal (SN)
          </p>
        </div>

        <nav class="ld-footer-nav" aria-label="Liens de pied de page">
          <a href="#/app" class="ld-footer-link">Classes</a>
          <a href="#/annales" class="ld-footer-link">Annales</a>
          <a href="#/tarifs" class="ld-footer-link">Tarifs</a>
          <a href="#/app?ancre=bloc-faq" class="ld-footer-link">FAQ</a>
          <a href="#/prof" class="ld-footer-link">Espace prof</a>
          <a href="#/app?ancre=bloc-faq" class="ld-footer-link ld-footer-link--muted">Mentions légales</a>
        </nav>
      </div>
    </footer>
  `;
}
