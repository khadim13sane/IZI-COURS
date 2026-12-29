// Sections de l'administration et sous-onglets. Les clés (`tab`) sont celles
// d'`activeAdminTab` dans adminView.js : on regroupe l'existant, on ne le change pas.

export const ADMIN_SECTIONS = [
  {
    id: 'overview',
    label: 'Vue d’ensemble',
    subtitle: 'L’activité de la plateforme en un coup d’œil.',
    tabs: [{ tab: 'overview', label: 'Vue d’ensemble' }]
  },
  {
    id: 'students',
    label: 'Élèves & Comptes',
    subtitle: 'Rechercher, suivre et gérer les comptes.',
    tabs: [
      { tab: 'students', label: 'Élèves' },
      { tab: 'passes', label: 'Pass' }
    ]
  },
  {
    id: 'pricing',
    label: 'Abonnements & Tarifs',
    subtitle: 'Formules et codes promo du Pass.',
    tabs: [
      { tab: 'pricing', label: 'Formules' },
      { tab: 'promos', label: 'Codes promo' }
    ]
  },
  {
    id: 'payments',
    label: 'Paiements & Revenus',
    subtitle: 'Journal des paiements et revenus, brut et net.',
    tabs: [{ tab: 'payments', label: 'Paiements' }]
  },
  {
    id: 'content',
    label: 'Contenu & Signalements',
    subtitle: 'Catalogue pédagogique et errata.',
    tabs: [
      { tab: 'catalog', label: 'Catalogue' },
      { tab: 'reports', label: 'Signalements' },
      { tab: 'lessons', label: 'Leçons & Documents' },
      { tab: 'quiz', label: 'Quiz' },
      { tab: 'featured', label: 'À la une' },
      { tab: 'classes', label: 'Classes & Matières' }
    ]
  },
  {
    id: 'assistant',
    label: 'Assistant Daradji',
    subtitle: 'Usage, fournisseur et interrupteur.',
    tabs: [{ tab: 'assistant', label: 'Assistant' }]
  },
  {
    id: 'announcements',
    label: 'Annonces & Emails',
    subtitle: 'Bandeau de l’accueil et emails transactionnels.',
    tabs: [
      { tab: 'announcements', label: 'Annonces' },
      { tab: 'emails', label: 'Emails' }
    ]
  },
  {
    id: 'settings',
    label: 'Paramètres & Audit',
    subtitle: 'Réglages du site et traçabilité.',
    tabs: [
      { tab: 'settings', label: 'Paramètres' },
      { tab: 'audit', label: 'Journal d’audit' }
    ]
  }
];

export function sectionOfTab(tab) {
  const found = ADMIN_SECTIONS.find((s) => s.tabs.some((t) => t.tab === tab));
  return found ? found.id : 'overview';
}

export function normalizeTab(tab) {
  return ADMIN_SECTIONS.some((s) => s.tabs.some((t) => t.tab === tab)) ? tab : 'overview';
}

export function defaultTabOf(sectionId) {
  const section = ADMIN_SECTIONS.find((s) => s.id === sectionId);
  return section ? section.tabs[0].tab : 'overview';
}
