import { escapeHtml } from '../../utils/dom.js';
import { renderDarajiLogoSvg } from './ui.js';

const FOOTER_COLUMNS = [
  {
    title: 'EXAMENS',
    links: [
      { label: 'BFEM (3ème)', href: '#/classe/3eme' },
      { label: 'Baccalauréat (Terminale)', href: '#/classe/terminale' },
      { label: 'Examen blanc chronométré', href: '#/examen-blanc' },
      { label: 'Annales 2020–2025', href: '#/annales' }
    ]
  },
  {
    title: 'LES PROGRAMMES',
    links: [
      { label: 'Programme 6ème', href: '#/classe/6eme' },
      { label: 'Programme 5ème', href: '#/classe/5eme' },
      { label: 'Programme 4ème', href: '#/classe/4eme' },
      { label: 'Programme 3ème', href: '#/classe/3eme' },
      { label: 'Programme Seconde', href: '#/classe/seconde' },
      { label: 'Programme Première', href: '#/classe/premiere' },
      { label: 'Programme Terminale', href: '#/classe/terminale' }
    ]
  },
  {
    title: 'NOS MATIÈRES',
    links: [
      { label: 'Mathématiques', href: '#/classe/3eme/mathematiques' },
      { label: 'Français', href: '#/classe/3eme/francais' },
      { label: 'Physique-Chimie', href: '#/classe/3eme/physique-chimie' },
      { label: 'SVT', href: '#/classe/3eme/svt' },
      { label: 'Histoire', href: '#/classe/3eme/histoire' },
      { label: 'Géographie', href: '#/classe/3eme/geographie' },
      { label: 'Anglais', href: '#/classe/3eme/anglais' },
      { label: 'Philosophie', href: '#/classe/terminale/philosophie' }
    ]
  },
  {
    title: 'OUTILS DARAJI',
    links: [
      { label: 'TD & Exercices corrigés', href: '#/td/6eme-maths-01-nombres-decimaux' },
      { label: 'Quiz interactifs', href: '#/recherche?cat=quiz' },
      { label: 'Méthodo & Dissertations', href: '#/methodo' },
      { label: 'Assistant Daraji (IA)', href: '#/assistant' },
      { label: 'Espace Prof · Devoirs', href: '#/prof' }
    ]
  },
  {
    title: 'INFORMATIONS',
    links: [
      { label: 'Tarifs (Wave & Orange Money)', href: '#/tarifs' },
      { label: 'Questions fréquentes (FAQ)', href: '#/app?ancre=bloc-faq' },
      { label: 'Lecture hors ligne', href: '#/compte' },
      { label: 'Mentions légales', href: '#/app?ancre=bloc-faq' }
    ]
  }
];

export function renderLandingFooter() {
  return `
    <footer class="ld-footer-navy">
      <div class="ld-container">
        <div class="ld-footer-brand-row">
          <a href="#/" class="ld-brand ld-brand--inverse" aria-label="Accueil Daraji">
            ${renderDarajiLogoSvg(36)}
            <span class="ld-brand-copy">
              <span class="ld-brand-name ld-brand-name--inverse">Daraji</span>
              <span class="ld-brand-sub ld-brand-sub--inverse">COLLÈGE &amp; LYCÉE · SN</span>
            </span>
          </a>
          <p class="ld-footer-tagline">
            Plateforme éducative sénégalaise, conforme aux programmes officiels du MEN (6ème → Terminale).
          </p>
        </div>

        <nav class="ld-footer-columns" aria-label="Navigation du pied de page">
          ${FOOTER_COLUMNS.map(
            (col) => `
            <div class="ld-footer-col">
              <h3 class="ld-footer-col-title">${escapeHtml(col.title)}</h3>
              <ul class="ld-footer-col-list">
                ${col.links
                  .map(
                    (l) => `<li><a href="${escapeHtml(l.href)}" class="ld-footer-col-link">${escapeHtml(l.label)}</a></li>`
                  )
                  .join('')}
              </ul>
            </div>
          `
          ).join('')}
        </nav>

        <div class="ld-footer-bottom-bar">
          <span id="footer-copyright-admin">© 2026 Daraji — Conçu avec fierté au Sénégal (SN)</span>
          <span>Programme officiel MEN · Lecture hors connexion · Paiements Wave &amp; Orange Money</span>
        </div>
      </div>
    </footer>
  `;
}
