/**
 * Adaptateur DaradjiSN : convertit un chapitre JSON généré par le pipeline
 * `scripts/extract-chapitre.mjs` ou `scripts/enrich-from-curriculum.mjs`
 * en objet leçon 100 % compatible avec `LessonView` (standard complet « Racine carrée »).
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

function mapRichSubsection(sub, secIdx, subIdx, useRoman = false) {
  const rawContenu = sub.contenu ?? sub.paragraphes;
  const contenu = Array.isArray(rawContenu)
    ? rawContenu.filter(Boolean)
    : rawContenu
      ? [String(rawContenu)]
      : [];

  const out = {
    numero: String(
      sub.numero ||
        (sub.lettre
          ? `${sub.lettre}.`
          : useRoman
            ? `${LETTERS[subIdx] || subIdx + 1}.`
            : `${secIdx + 1}.${subIdx + 1}`)
    ),
    titre: String(sub.titre || `Sous-partie ${secIdx + 1}.${subIdx + 1}`),
    contenu
  };

  ['definition', 'regle', 'propriete'].forEach((k) => {
    if (sub[k]) out[k] = sub[k];
  });

  if (Array.isArray(sub.formules) && sub.formules.length) {
    out.formules = sub.formules.filter(Boolean);
  }

  if (sub.tableau && Array.isArray(sub.tableau.headers) && sub.tableau.headers.length && Array.isArray(sub.tableau.rows) && sub.tableau.rows.length) {
    out.tableau = {
      ...(sub.tableau.titre ? { titre: String(sub.tableau.titre) } : {}),
      headers: sub.tableau.headers,
      rows: sub.tableau.rows
    };
  }

  if (sub.demonstration && (sub.demonstration.titre || (sub.demonstration.etapes || []).length)) {
    out.demonstration = {
      titre: String(sub.demonstration.titre || 'Démonstration'),
      etapes: Array.isArray(sub.demonstration.etapes) ? sub.demonstration.etapes.filter(Boolean) : [],
      conclusion: String(sub.demonstration.conclusion || '')
    };
  }

  if (sub.equations && Array.isArray(sub.equations.items) && sub.equations.items.length) {
    out.equations = sub.equations;
  }

  if (sub.methode && ((sub.methode.etapes || []).length || (sub.methode.blocs || []).length || sub.methode.titre)) {
    out.methode = {
      titre: String(sub.methode.titre || 'Méthode'),
      etapes: Array.isArray(sub.methode.etapes) ? sub.methode.etapes.filter(Boolean) : [],
      ...(Array.isArray(sub.methode.blocs) && sub.methode.blocs.length ? { blocs: sub.methode.blocs } : {})
    };
  }

  const exemples = Array.isArray(sub.exemples_resolus) ? sub.exemples_resolus : Array.isArray(sub.exemplesResolus) ? sub.exemplesResolus : [];
  if (exemples.length) {
    out.exemplesResolus = exemples.map((ex, eIdx) => ({
      titre: String(ex.titre || `Exemple résolu ${eIdx + 1}`),
      enonce: String(ex.enonce || ''),
      etapes: Array.isArray(ex.etapes)
        ? ex.etapes.filter(Boolean)
        : String(ex.contenu || '')
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean),
      conclusion: String(ex.conclusion || '')
    }));
  }

  const rawAtt = sub.attention ?? sub.remarque;
  if (rawAtt) {
    if (typeof rawAtt === 'object') {
      const t = String(rawAtt.titre || rawAtt.title || '').trim();
      const c = String(rawAtt.contenu || rawAtt.content || '').trim();
      if (t || c) out.remarque = t ? `${t} : ${c}` : c;
    } else {
      const remarque = String(rawAtt).trim();
      if (remarque) out.remarque = remarque;
    }
  }

  if (Array.isArray(sub.encadres_svt) && sub.encadres_svt.length) {
    out.svtBoxes = sub.encadres_svt;
  }
  if (Array.isArray(sub.schemas) && sub.schemas.length) {
    out.schemas = sub.schemas;
  }
  if (Array.isArray(sub.schema_ids) && sub.schema_ids.length) {
    out.schemaIds = sub.schema_ids;
  }

  return out;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

function mapSection(sec, idx, useRoman = false) {
  // Format approfondi « Racine carrée » (sous_sections multiples 1.1, 1.2, 1.3…)
  if (Array.isArray(sec.sous_sections) && sec.sous_sections.length) {
    const rawIntro = sec.introduction ?? sec.chapeau ?? sec.explication_complete;
    const introParas = Array.isArray(rawIntro)
      ? rawIntro.filter(Boolean)
      : rawIntro
        ? [String(rawIntro)]
        : [];
    const prefix = sec.chiffre
      ? `${sec.chiffre}.`
      : useRoman
        ? `${ROMAN[idx] || idx + 1}.`
        : `${idx + 1}.`;
    return {
      id: `sec-${idx + 1}`,
      title: /^(?:\d+|[IVX]+)\./.test(String(sec.titre || '').trim())
        ? String(sec.titre).trim()
        : `${prefix} ${sec.titre || `Section ${idx + 1}`}`,
      paragraphs: introParas,
      subsections: sec.sous_sections.map((sub, subIdx) => mapRichSubsection(sub, idx, subIdx, useRoman)),
      ...(Array.isArray(sec.encadres_svt) && sec.encadres_svt.length ? { svtBoxes: sec.encadres_svt } : {}),
      ...(Array.isArray(sec.schemas) && sec.schemas.length ? { schemas: sec.schemas } : {}),
      ...(Array.isArray(sec.schema_ids) && sec.schema_ids.length ? { schemaIds: sec.schema_ids } : {})
    };
  }

  // Rétrocompatibilité avec le format plat (encadres)
  const encadres = Array.isArray(sec.encadres) ? sec.encadres : [];
  const regles = encadres.filter((e) => e.type === 'REGLE');
  const methodes = encadres.filter((e) => e.type === 'METHODE');
  const exemples = encadres.filter((e) => e.type === 'EXEMPLE_RESOLU');
  const attentions = encadres.filter((e) => e.type === 'ATTENTION');

  const subsections = [];
  if (regles.length || methodes.length || exemples.length || attentions.length || (sec.formules || []).length) {
    subsections.push({
      numero: useRoman ? 'A.' : `${idx + 1}.1`,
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
    // Le titre généré porte parfois déjà son numéro (« 1. De la phrase… ») : ne pas le doubler.
    title: `${useRoman ? ROMAN[idx] || idx + 1 : idx + 1}. ${String(sec.titre || `Section ${idx + 1}`).trim().replace(/^(?:\d+|[IVX]+)\s*[.)]\s*/, '')}`,
    paragraphs: subsections.length
      ? []
      : Array.isArray(sec.explication_complete)
        ? sec.explication_complete
        : [sec.explication_complete].filter(Boolean),
    ...(subsections.length ? { subsections } : {}),
    ...(Array.isArray(sec.schemas) && sec.schemas.length ? { schemas: sec.schemas } : {}),
    ...(Array.isArray(sec.schema_ids) && sec.schema_ids.length ? { schemaIds: sec.schema_ids } : {})
  };
}

export function adaptGeneratedChapterToLesson(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const classId = normalizeClassId(raw.niveau);
  const subjectId = normalizeSubjectId(raw.matiere);
  const num = Number(raw.numero_chapitre) || 1;
  const title = String(raw.titre_chapitre || 'Chapitre sans titre').trim();
  const durationH = Number(raw.duree_heures) || 2;

  const diagRaw = Array.isArray(raw.diagnostic_quiz)
    ? raw.diagnostic_quiz
    : Array.isArray(raw.diagnosticQuiz)
      ? raw.diagnosticQuiz
      : [];

  const flashcardsRaw = Array.isArray(raw.flashcards) ? raw.flashcards : [];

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
    chapterNumber: num,
    title,
    ...(raw.template ? { template: String(raw.template) } : {}),
    ...(raw.accroche ? { accroche: String(raw.accroche) } : {}),
    ...(raw.introduction ? { introduction: raw.introduction } : {}),
    ...(raw.problematique ? { problematique: String(raw.problematique) } : {}),
    ...(raw.conclusion ? { conclusion: raw.conclusion } : {}),
    ...(Array.isArray(raw.vocabulaire) && raw.vocabulaire.length ? { vocabulaire: raw.vocabulaire } : {}),
    ...(Array.isArray(raw.schemas) && raw.schemas.length ? { schemas: raw.schemas } : {}),
    description:
      raw.resume_court ||
      (Array.isArray(raw.objectifs_pedagogiques) ? raw.objectifs_pedagogiques.slice(0, 2).join(' · ') : title),
    duration: `${durationH} h`,
    offlineReady: true,
    hasVideo: false,
    tags: [raw.matiere, raw.niveau, raw.serie].filter(Boolean),
    objectives: Array.isArray(raw.objectifs_pedagogiques) ? raw.objectifs_pedagogiques : [],
    prerequisites: Array.isArray(raw.prerequis) ? raw.prerequis : [],
    ...(diagRaw.length
      ? {
          diagnosticQuiz: diagRaw.map((q, i) => ({
            id: q.id || `dq${i + 1}`,
            question: String(q.question || ''),
            options: Array.isArray(q.options) ? q.options : [],
            correctIndex: Number(q.correctIndex ?? q.reponse_index ?? 0),
            explanation: String(q.explanation || q.explication || '')
          }))
        }
      : {}),
    sections: Array.isArray(raw.sections)
      ? raw.sections.map((sec, i) => mapSection(sec, i, ['physique-chimie', 'svt'].includes(subjectId)))
      : [],
    exercises: Array.isArray(raw.exercices)
      ? raw.exercices.map((ex, i) => ({
          id: ex.id || `ex${i + 1}`,
          title: `Exercice ${ex.numero || i + 1} (${String(ex.type || 'Application').replace(/_/g, ' ')}) : ${ex.titre || ''}`.replace(/:\s*$/, ''),
          statement: String(ex.enonce || ''),
          solution: (() => { const c = ex.corrige_etapes ?? ex.corrige; return Array.isArray(c) ? c.join('\n') : String(c || ''); })(),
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
    ...(flashcardsRaw.length
      ? {
          flashcards: flashcardsRaw.map((fc) => ({
            tag: String(fc.tag || 'Mémo'),
            front: String(fc.front || ''),
            back: String(fc.back || '')
          }))
        }
      : {}),
    metadata_future: raw.metadata_future || { wolof_pret: false }
  };
}
