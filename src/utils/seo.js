/**
 * Titre, description et canonical de la page courante (routeur par hash).
 * Le canonical d'une leçon / classe / matière pointe vers la page statique
 * /cours/... générée par scripts/generate-seo.mjs, pour regrouper les signaux.
 */
import { INITIAL_CLASSES, INITIAL_SUBJECTS } from '../data/curriculum.js';

const SITE = 'DaradjiSN';
const DEFAULT_TITLE = `${SITE} — Cours, révisions, BFEM et Bac au Sénégal`;
const DEFAULT_DESC =
  'Cours du programme sénégalais de la 6ème à la Terminale (séries S1, S2, L1, L2), accessibles hors ligne : TD, exercices corrigés, quiz et annales du BFEM et du Bac pour réviser et réussir tes examens.';

const STATIC_TITLES = {
  tarifs: 'Pass DaradjiSN : tarifs et avantages',
  pass: 'Pass DaradjiSN : tarifs et avantages',
  recherche: 'Recherche de cours et d’exercices',
  compte: 'Mon compte',
  admin: 'Administration',
  assistant: 'Assistant IA',
  td: 'Travaux dirigés corrigés',
  methodo: 'Méthodologie',
  examen: 'Examen blanc',
  defi: 'Défi du jour'
};

function setMeta(selector, create, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(el.tagName === 'LINK' ? 'href' : 'content', value);
}

export function updateDocumentSeo(segments, lookupLesson) {
  const [root, a, b] = segments;
  const cls = INITIAL_CLASSES.find((c) => c.id === (root === 'classe' ? a : lookupLesson?.(a)?.classId));
  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESC;
  let canonicalPath = '/';

  if (root === 'lecon' && a) {
    const lesson = lookupLesson?.(a);
    if (lesson) {
      const subject = INITIAL_SUBJECTS.find((s) => s.id === lesson.subjectId);
      title = `${lesson.title} : cours de ${subject?.name || ''} ${cls?.name || ''} | ${SITE}`.replace(/\s+/g, ' ');
      description = lesson.description || description;
      canonicalPath = `/cours/${lesson.classId}/${lesson.subjectId}/${lesson.id}/`;
    }
  } else if (root === 'classe' && cls) {
    const subject = b && b !== 'annales' ? INITIAL_SUBJECTS.find((s) => s.id === b) : null;
    if (subject) {
      title = `Cours de ${subject.name} en ${cls.name} | ${SITE}`;
      description = `${subject.name} en ${cls.name} au Sénégal : cours, exercices et quiz. ${subject.summary || ''}`.trim();
      canonicalPath = `/cours/${cls.id}/${subject.id}/`;
    } else {
      title = `Cours de ${cls.name} au Sénégal | ${SITE}`;
      description = cls.description || description;
      canonicalPath = `/cours/${cls.id}/`;
    }
  } else if (STATIC_TITLES[root]) {
    title = `${STATIC_TITLES[root]} | ${SITE}`;
  }

  document.title = title;
  setMeta('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }), description);
  setMeta('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), `${window.location.origin}${canonicalPath}`);
  setMeta('meta[property="og:title"]', () => {
    const m = document.createElement('meta');
    m.setAttribute('property', 'og:title');
    return m;
  }, title);
  setMeta('meta[property="og:description"]', () => {
    const m = document.createElement('meta');
    m.setAttribute('property', 'og:description');
    return m;
  }, description);
}
