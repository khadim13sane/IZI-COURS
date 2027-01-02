// Classes et séries que l'on peut choisir à l'inscription. Même liste que
// l'onboarding de Daraji (`ONBOARDING_CLASS_OPTIONS`) : à garder alignées.
// La classe enregistrée ici est celle qui verrouille l'accès de l'élève.

export const CLASS_IDS = [
  '6eme',
  '5eme',
  '4eme',
  '3eme',
  'seconde',
  'premiere',
  'terminale',
] as const;
export type ClassId = (typeof CLASS_IDS)[number];

/** Séries proposées par classe. Vide : pas de série. */
const SERIES: Record<ClassId, readonly string[]> = {
  '6eme': [],
  '5eme': [],
  '4eme': [],
  '3eme': [],
  seconde: ['S', 'L'],
  premiere: ['S', 'L', 'G'],
  terminale: ['S1', 'S2', 'L1', 'L2', 'G'],
};

const CLASS_LABEL: Record<ClassId, string> = {
  '6eme': '6ème',
  '5eme': '5ème',
  '4eme': '4ème',
  '3eme': '3ème',
  seconde: '2nde',
  premiere: '1ère',
  terminale: 'Tle',
};

export type ClassChoice = { classId: ClassId; seriesId: string | null; seriesLabel: string };

/**
 * Valide le couple classe + série. La série est obligatoire en Terminale, facultative
 * en Seconde et en Première, interdite au collège. Renvoie null si le choix est invalide.
 */
export function resolveClassChoice(classId: unknown, seriesId: unknown): ClassChoice | null {
  if (typeof classId !== 'string' || !(CLASS_IDS as readonly string[]).includes(classId)) {
    return null;
  }
  const cls = classId as ClassId;
  const series = typeof seriesId === 'string' ? seriesId.trim() : '';
  const allowed = SERIES[cls];
  if (series && !allowed.includes(series)) return null;
  if (cls === 'terminale' && !series) return null;
  return {
    classId: cls,
    seriesId: series || null,
    seriesLabel: series
      ? `${CLASS_LABEL[cls]} ${series === 'G' ? 'STEG' : series}`
      : CLASS_LABEL[cls],
  };
}

/** Choix proposés dans le formulaire d'inscription (même ordre que l'onboarding de Daraji). */
export const SIGNUP_CLASS_CHOICES: { classId: ClassId; label: string }[] = [
  { classId: '6eme', label: '6ème' },
  { classId: '5eme', label: '5ème' },
  { classId: '4eme', label: '4ème' },
  { classId: '3eme', label: '3ème (BFEM)' },
  { classId: 'seconde', label: 'Seconde' },
  { classId: 'premiere', label: 'Première' },
  { classId: 'terminale', label: 'Terminale (Bac)' },
];

export function seriesOf(classId: string): readonly string[] {
  return (SERIES as Record<string, readonly string[]>)[classId] ?? [];
}
