/**
 * Icône et couleurs de chaque matière : SEUL endroit où elles sont définies.
 * Pages classe, barre latérale et tableau de bord lisent ce module (plus de tables copiées).
 *  - icon   : clé de `components/icons.js` (et `dashIcons.js`) ;
 *  - accent : couleur franche (puce, bordure, pastille) ;
 *  - tint   : fond pastel de l'icône ;
 *  - ink    : couleur du pictogramme sur le fond pastel.
 * Une matière inconnue reçoit le thème `default`.
 */
export const SUBJECT_THEME = {
  mathematiques: { icon: 'math', accent: '#3B82F6', tint: '#E0ECFF', ink: '#1D4ED8' },
  francais: { icon: 'french', accent: '#E85D44', tint: '#FFEDE9', ink: '#C2410C' },
  'physique-chimie': { icon: 'physics', accent: '#8B5CF6', tint: '#EDE9FE', ink: '#6D28D9' },
  svt: { icon: 'svt', accent: '#10B981', tint: '#DCFCE7', ink: '#15803D' },
  histoire: { icon: 'history', accent: '#F59E0B', tint: '#FEF3C7', ink: '#B45309' },
  geographie: { icon: 'geography', accent: '#14B8A6', tint: '#CCFBF1', ink: '#0F766E' },
  anglais: { icon: 'english', accent: '#6366F1', tint: '#E0E7FF', ink: '#4338CA' },
  philosophie: { icon: 'philosophy', accent: '#334155', tint: '#FFE4E6', ink: '#BE123C' },
  economie: { icon: 'economy', accent: '#8C5A0B', tint: '#FDF3DF', ink: '#8C5A0B' },
  default: { icon: 'book', accent: '#4C3DB5', tint: '#EDE9FE', ink: '#4C3DB5' }
};

export function subjectTheme(subjectId) {
  return SUBJECT_THEME[subjectId] || SUBJECT_THEME.default;
}

/** Variables CSS à poser sur l'élément : `--subj-accent`, `--subj-tint`, `--subj-ink`. */
export function subjectThemeStyle(subjectId) {
  const t = subjectTheme(subjectId);
  return `--subj-accent:${t.accent};--subj-tint:${t.tint};--subj-ink:${t.ink};`;
}
