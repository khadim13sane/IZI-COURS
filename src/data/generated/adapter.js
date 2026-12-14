/**
 * Adaptateur DaradjiSN : convertit un chapitre JSON généré par le pipeline
 * `scripts/extract-chapitre.mjs` en objet leçon 100 % compatible avec `LessonView`.
 */

const SUBJECT_ALIASES = {
  maths: 'mathematiques',
  mathematiques: 'mathematiques',
  math: 'mathematiques',
  pc: 'physique-chimie',
  'physique-chimie': 'physique-chimie',
  svt: 'svt',
  francais: 'francais',
  fr: 'francais',
  histoire: 'histoire',
  geographie: 'geographie',
  'histoire-geo': 'histoire',
  hg: 'histoire',
  anglais: 'anglais',
  philosophie: 'philosophie',
  philo: 'philosophie',
  economie: 'economie',
  eco: 'economie'
};

function normalizeClassId(niveau) {
  const s = String(niveau || '3eme')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
  if (s.startsWith('6')) return '6eme';
  if (s.startsWith('5')) return '5eme';
  if (s.startsWith('4')) return '4eme';
  if (s.startsWith('3')) return '3eme';
  if (s.startsWith('2') || s.includes('seconde')) return 'seconde';
  if (s.startsWith('1') || s.includes('premiere')) return 'premiere';
  if (s.startsWith('t') || s.includes('terminale')) return 'terminale';
  return s || '3eme';
}

function normalizeSubjectId(matiere) {
  const s = String(matiere || 'mathematiques')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return SUBJECT_ALIASES[s] || s || 'mathematiques';
}

function mapSection(sec, idx) {
  const encadres = Array.isArray(sec.encadres) ? sec.encadres : [];
  const regles = encadres.filter((e) => e.type === 'REGLE');
  const methodes = encadres.filter((e) => e.type === 'METHODE');
  const exemples = encadres.filter((e) => e.type === 'EXEMPLE_RESOLU');
  const attentions = encadres.filter((e) => e.type === 'ATTENTION');

  const subsections = [];
  if (regles.length || methodes.length || exemples.length || attentions.length || (sec.formules || []).length) {
    subsections.push({
      numero: `${idx + 1}.1`,
      titre: sec.titre || `Partie ${idx + 1}`,
      contenu: [
        ...(Array.isArray(sec.explication_complete) ? sec.explication_complete : [sec.explication_complete].filter(Boolean)),
        ...regles.map((r) => `${r.titre ? `${r.titre} : ` : ''}${r.contenu || ''}`.trim())
      ],
      ...(Array.isArray(sec.formules) && sec.formules.length ? { formules: sec.formules } : {}),
      ...(methodes.length
        ? {
            methode: {
              titre: methodes[0].titre || 'Méthode',
              etapes: methodes.flatMap((m) =>
                String(m.contenu || '')
                  .split('\n')
                  .map((l) => l.trim())
                  .filter(Boolean)
              )
            }
          }
        : {}),
      ...(exemples.length
        ? {
            exemplesResolus: exemples.map((ex, eIdx) => ({
              titre: ex.titre || `Exemple résolu ${eIdx + 1}`,
              enonce: ex.enonce || '',
              etapes: String(ex.contenu || '')
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean),
              conclusion: ex.conclusion || ''
            }))
          }
        : {}),
      ...(attentions.length
        ? {
            remarque: attentions
              .map((a) => `${a.titre ? `${a.titre} : ` : ''}${a.contenu || ''}`.trim())
              .join(' ')
          }
        : {})
    });
  }

  return {
    id: `sec-${idx + 1}`,
    title: `${idx + 1}. ${sec.titre || `Section ${idx + 1}`}`,
    paragraphs: subsections.length
      ? []
      : Array.isArray(sec.explication_complete)
        ? sec.explication_complete
        : [sec.explication_complete].filter(Boolean),
    ...(subsections.length ? { subsections } : {})
  };
}

export function adaptGeneratedChapterToLesson(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const classId = normalizeClassId(raw.niveau);
  const subjectId = normalizeSubjectId(raw.matiere);
  const num = Number(raw.numero_chapitre) || 1;
  const title = String(raw.titre_chapitre || 'Chapitre sans titre').trim();
  const durationH = Number(raw.duree_heures) || 2;

  return {
    id: String(raw.id || `${classId}-${subjectId}-${String(num).padStart(2, '0')}`),
    isDemo: false,
    status: 'terminée',
    classId,
    subjectId,
    series: raw.serie || 'Tronc commun',
    categoryId: 'cours',
    part: raw.partie || 'Programme officiel du Sénégal',
    chapter: `Chapitre ${num} : ${title}`,
    title,
    description:
      raw.resume_court ||
      (Array.isArray(raw.objectifs_pedagogiques) ? raw.objectifs_pedagogiques.slice(0, 2).join(' · ') : title),
    duration: `${durationH} h`,
    offlineReady: true,
    hasVideo: false,
    tags: [raw.matiere, raw.niveau, raw.serie].filter(Boolean),
    objectives: Array.isArray(raw.objectifs_pedagogiques) ? raw.objectifs_pedagogiques : [],
    prerequisites: Array.isArray(raw.prerequis) ? raw.prerequis : [],
    sections: Array.isArray(raw.sections) ? raw.sections.map(mapSection) : [],
    exercises: Array.isArray(raw.exercices)
      ? raw.exercices.map((ex, i) => ({
          id: ex.id || `ex${i + 1}`,
          title: `Exercice ${ex.numero || i + 1} (${ex.type || 'Application'}) : ${ex.titre || ''}`.replace(/:\s*$/, ''),
          statement: String(ex.enonce || ''),
          solution: Array.isArray(ex.corrige_etapes) ? ex.corrige_etapes.join('\n') : String(ex.corrige_etapes || ''),
          necessite_schema: Boolean(ex.necessite_schema)
        }))
      : [],
    quiz: Array.isArray(raw.quiz)
      ? raw.quiz.map((q, i) => ({
          id: q.id || `q${i + 1}`,
          question: String(q.question || ''),
          options: Array.isArray(q.options) ? q.options : [],
          correctIndex: Number(q.correctIndex ?? q.reponse_index ?? 0),
          explanation: String(q.explanation || q.explication || '')
        }))
      : [],
    memo: Array.isArray(raw.fiche_memo) ? raw.fiche_memo : [],
    lexicon: Array.isArray(raw.lexique)
      ? raw.lexique.map((item) => ({
          term: String(item.terme || item.term || ''),
          def: String(item.definition || item.def || '')
        }))
      : [],
    metadata_future: raw.metadata_future || { wolof_pret: false }
  };
}
