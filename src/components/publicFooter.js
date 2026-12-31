import { CONTACT_EMAIL } from '../lib/siteContact.js';

/** Bas de page commun aux pages publiques (accueil, tarifs, cours, annales, FAQ). */
export function renderPublicFooter({ ctaHref = '#/classe/3eme' } = {}) {
  const year = new Date().getFullYear();
  return `
    <footer class="public-footer">
      <div class="public-footer-inner">
        <a href="${ctaHref}" class="public-footer-cta">Commencer gratuitement</a>
        <nav class="public-footer-links" aria-label="Pied de page">
          <a href="#/faq">FAQ</a>
          <a href="mailto:${CONTACT_EMAIL}">Contact</a>
        </nav>
        <p class="public-footer-mail"><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>
        <p class="public-footer-copy">© ${year} DaradjiSN</p>
      </div>
    </footer>
  `;
}
