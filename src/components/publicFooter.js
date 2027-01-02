import { CONTACT_EMAIL } from '../lib/siteContact.js';
import { isClassLocked } from '../lib/classAccess.js';

/** Bas de page unique de l'application (accueil, cours, annales, FAQ, compte…). `extraLinksHtml` : liens légaux réglés par l'administration. */
export function renderPublicFooter({ ctaHref = '#/classe/3eme', extraLinksHtml = '' } = {}) {
  const year = new Date().getFullYear();
  return `
    <footer class="public-footer">
      <div class="public-footer-inner">
        <a href="${ctaHref}" class="public-footer-cta">Commencer gratuitement</a>
        <nav class="public-footer-links" aria-label="Pied de page">
          <a href="/cours/">Plan des cours</a>
          <a href="#/recherche?cat=quiz">Quiz</a>
          <a href="#/recherche?tag=orientation">Orientation</a>
          <a href="#/prof">Espace Prof</a>
          ${isClassLocked() ? '' : '<a href="#/suivi">Suivi</a>'}
          <a href="#/faq">FAQ</a>
          <a href="mailto:${CONTACT_EMAIL}">Contact</a>
          ${extraLinksHtml}
        </nav>
        <p class="public-footer-mail"><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>
        <p class="public-footer-copy">© ${year} DaradjiSN</p>
      </div>
    </footer>
  `;
}
