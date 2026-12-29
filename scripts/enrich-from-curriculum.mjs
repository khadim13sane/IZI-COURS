#!/usr/bin/env node
/**
 * Pipeline local DaradjiSN — Standard COMPLET « Racine carrée » (vrai manuel scolaire)
 * Enrichit les chapitres officiels de `src/data/lessons.js` avec :
 *   - 3 à 4 grandes parties × 2 à 3 sous-sections (`1.1`, `1.2`, `1.3` = 8 à 11 sous-sections)
 *   - Petit test de départ (`diagnostic_quiz` : 3 questions)
 *   - Démonstrations rigoureuses, tableaux récapitulatifs, méthodes numérotées, exemples résolus pas à pas, pièges d'examen
 *   - 5 à 6 exercices progressifs corrigés étape par étape (+ détection `necessite_schema`)
 *   - 10 à 12 QCM d'auto-évaluation + Fiche mémo + Lexique + 6 Flashcards Révision Express
 *
 * Exemples :
 *   node scripts/enrich-from-curriculum.mjs --niveau terminale --matiere mathematiques --id tle-maths-01-limites-continuite-bijection --force
 *   node scripts/enrich-from-curriculum.mjs --niveau terminale --matiere mathematiques --force
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { rebuildGeneratedIndex, slugify } from './extract-chapitre.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const GENERATED_ROOT = path.join(PROJECT_ROOT, 'src', 'data', 'generated');

dotenv.config({ path: path.join(PROJECT_ROOT, '.env') });
dotenv.config({ path: path.join(PROJECT_ROOT, '.env.local'), override: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function getFlag(argv, flag) {
  const idx = argv.indexOf(flag);
  if (idx === -1 || idx + 1 >= argv.length) return '';
  return argv[idx + 1];
}

const DEEP_CHAPTER_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    niveau: { type: Type.STRING },
    serie: { type: Type.STRING },
    matiere: { type: Type.STRING },
    partie: { type: Type.STRING },
    numero_chapitre: { type: Type.INTEGER },
    titre_chapitre: { type: Type.STRING },
    resume_court: { type: Type.STRING },
    duree_heures: { type: Type.NUMBER },
    objectifs_pedagogiques: { type: Type.ARRAY, items: { type: Type.STRING } },
    prerequis: { type: Type.ARRAY, items: { type: Type.STRING } },
    diagnostic_quiz: {
      type: Type.ARRAY,
      description: 'Exactement 3 questions rapides de prérequis (Petit test de départ)',
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctIndex: { type: Type.INTEGER },
          explanation: { type: Type.STRING }
        },
        required: ['question', 'options', 'correctIndex', 'explanation']
      }
    },
    sections: {
      type: Type.ARRAY,
      description: '3 à 4 grandes parties du cours, chacune découpée en 2 à 3 sous-sections (8 à 11 sous-sections au total)',
      items: {
        type: Type.OBJECT,
        properties: {
          titre: { type: Type.STRING },
          introduction: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '1 paragraphe d’accroche présentant l’enjeu de la grande partie'
          },
          sous_sections: {
            type: Type.ARRAY,
            description: '2 à 3 sous-sections numérotées (1.1, 1.2, 1.3…)',
            items: {
              type: Type.OBJECT,
              properties: {
                numero: { type: Type.STRING, description: 'Ex: 1.1, 1.2, 2.1' },
                titre: { type: Type.STRING },
                contenu: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '2 à 3 paragraphes complets, approfondis et pédagogiques (zéro résumé)'
                },
                formules: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Propriétés ou formules clés en LaTeX propre (sans délimiteurs externes $ ou $$)'
                },
                tableau: {
                  type: Type.OBJECT,
                  description: 'Tableau récapitulatif ou comparatif si pertinent',
                  properties: {
                    headers: { type: Type.ARRAY, items: { type: Type.STRING } },
                    rows: {
                      type: Type.ARRAY,
                      items: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                  }
                },
                demonstration: {
                  type: Type.OBJECT,
                  description: 'Démonstration rigoureuse ou justification clé (obligatoire sur au moins 2 sous-sections)',
                  properties: {
                    titre: { type: Type.STRING },
                    etapes: { type: Type.ARRAY, items: { type: Type.STRING } },
                    conclusion: { type: Type.STRING }
                  }
                },
                methode: {
                  type: Type.OBJECT,
                  description: 'Méthode pas à pas numérotée',
                  properties: {
                    titre: { type: Type.STRING },
                    etapes: { type: Type.ARRAY, items: { type: Type.STRING } }
                  }
                },
                exemples_resolus: {
                  type: Type.ARRAY,
                  description: '1 à 2 exemples résolus pas à pas avec vérification',
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      titre: { type: Type.STRING },
                      enonce: { type: Type.STRING },
                      etapes: { type: Type.ARRAY, items: { type: Type.STRING } },
                      conclusion: { type: Type.STRING }
                    },
                    required: ['titre', 'enonce', 'etapes', 'conclusion']
                  }
                },
                attention: {
                  type: Type.STRING,
                  description: 'Piège classique d’examen (BFEM/BAC) ou erreur fréquente à éviter'
                }
              },
              required: ['numero', 'titre', 'contenu']
            }
          }
        },
        required: ['titre', 'introduction', 'sous_sections']
      }
    },
    exercices: {
      type: Type.ARRAY,
      description: '5 à 6 exercices progressifs complets avec corrigés détaillés étape par étape',
      items: {
        type: Type.OBJECT,
        properties: {
          numero: { type: Type.INTEGER },
          type: { type: Type.STRING, enum: ['Application', 'Approfondissement', 'Sujet_Examen'] },
          titre: { type: Type.STRING },
          enonce: { type: Type.STRING },
          corrige_etapes: { type: Type.ARRAY, items: { type: Type.STRING } },
          necessite_schema: { type: Type.BOOLEAN },
          description_schema: { type: Type.STRING }
        },
        required: ['numero', 'type', 'titre', 'enonce', 'corrige_etapes', 'necessite_schema']
      }
    },
    quiz: {
      type: Type.ARRAY,
      description: '10 à 12 questions QCM progressives avec explication détaillée',
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctIndex: { type: Type.INTEGER },
          explanation: { type: Type.STRING }
        },
        required: ['question', 'options', 'correctIndex', 'explanation']
      }
    },
    fiche_memo: {
      type: Type.ARRAY,
      description: '6 à 8 points essentiels à retenir',
      items: { type: Type.STRING }
    },
    lexique: {
      type: Type.ARRAY,
      description: '6 à 8 définitions rigoureuses du chapitre',
      items: {
        type: Type.OBJECT,
        properties: {
          terme: { type: Type.STRING },
          definition: { type: Type.STRING }
        },
        required: ['terme', 'definition']
      }
    },
    flashcards: {
      type: Type.ARRAY,
      description: 'Exactement 6 flashcards Recto/Verso pour la Révision Express',
      items: {
        type: Type.OBJECT,
        properties: {
          tag: { type: Type.STRING, description: 'Ex: Définition, Théorème, Piège BAC, Méthode' },
          front: { type: Type.STRING },
          back: { type: Type.STRING }
        },
        required: ['tag', 'front', 'back']
      }
    },
    metadata_future: {
      type: Type.OBJECT,
      properties: { wolof_pret: { type: Type.BOOLEAN } },
      required: ['wolof_pret']
    }
  },
  required: [
    'id', 'niveau', 'serie', 'matiere', 'numero_chapitre', 'titre_chapitre',
    'duree_heures', 'objectifs_pedagogiques', 'prerequis', 'diagnostic_quiz',
    'sections', 'exercices', 'quiz', 'fiche_memo', 'lexique', 'flashcards', 'metadata_future'
  ]
};

const SVT_MANUAL_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    template: { type: Type.STRING, description: 'Toujours "svt_manuel"' },
    niveau: { type: Type.STRING },
    serie: { type: Type.STRING },
    matiere: { type: Type.STRING },
    partie: { type: Type.STRING },
    numero_chapitre: { type: Type.INTEGER },
    titre_chapitre: { type: Type.STRING },
    resume_court: { type: Type.STRING },
    accroche: { type: Type.STRING, description: 'Paragraphe concret d’accroche (3-4 lignes) pour la page Présentation' },
    duree_heures: { type: Type.NUMBER },
    objectifs_pedagogiques: { type: Type.ARRAY, items: { type: Type.STRING } },
    prerequis: { type: Type.ARRAY, items: { type: Type.STRING } },
    introduction: { type: Type.ARRAY, items: { type: Type.STRING }, description: '2 paragraphes avec mots-clés en **gras**' },
    problematique: { type: Type.STRING, description: 'Question scientifique directrice de la leçon' },
    schemas: {
      type: Type.ARRAY,
      description: '2 à 3 schémas scientifiques légendés (type "svg" avec svgCode propre ou type "image" avec imagePath)',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          titre: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['svg', 'image'] },
          svgCode: { type: Type.STRING, description: 'Code SVG propre responsive (viewBox, pastilles numérotées, labels .svt-label-text)' },
          imagePath: { type: Type.STRING, description: 'Chemin relatif assets/svt/[niveau]/[fichier].png si type image' },
          legende: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                num: { type: Type.INTEGER },
                label: { type: Type.STRING }
              },
              required: ['num', 'label']
            }
          }
        },
        required: ['id', 'titre', 'type', 'legende']
      }
    },
    diagnostic_quiz: DEEP_CHAPTER_SCHEMA.properties.diagnostic_quiz,
    sections: {
      type: Type.ARRAY,
      description: '3 grandes parties (I., II., III.), chacune découpée en sous-parties (A., B., C.)',
      items: {
        type: Type.OBJECT,
        properties: {
          titre: { type: Type.STRING, description: 'Ex: I. Localisation et protection...' },
          introduction: { type: Type.ARRAY, items: { type: Type.STRING } },
          sous_sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                numero: { type: Type.STRING, description: 'Lettre A, B ou C' },
                titre: { type: Type.STRING },
                contenu: { type: Type.ARRAY, items: { type: Type.STRING } },
                schema_ids: { type: Type.ARRAY, items: { type: Type.STRING } },
                encadres_svt: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING, enum: ['definition', 'synthese', 'attention'] },
                      titre: { type: Type.STRING },
                      contenu: { type: Type.STRING }
                    },
                    required: ['type', 'titre', 'contenu']
                  }
                }
              },
              required: ['numero', 'titre', 'contenu']
            }
          }
        },
        required: ['titre', 'sous_sections']
      }
    },
    conclusion: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Synthèse courte + transition vers la leçon suivante' },
    vocabulaire: {
      type: Type.ARRAY,
      description: '6 à 8 mots clés (Mot | Sens) pour le tableau Vocabulaire',
      items: {
        type: Type.OBJECT,
        properties: {
          mot: { type: Type.STRING },
          sens: { type: Type.STRING }
        },
        required: ['mot', 'sens']
      }
    },
    exercices: DEEP_CHAPTER_SCHEMA.properties.exercices,
    quiz: DEEP_CHAPTER_SCHEMA.properties.quiz,
    fiche_memo: DEEP_CHAPTER_SCHEMA.properties.fiche_memo,
    lexique: DEEP_CHAPTER_SCHEMA.properties.lexique,
    flashcards: DEEP_CHAPTER_SCHEMA.properties.flashcards,
    metadata_future: DEEP_CHAPTER_SCHEMA.properties.metadata_future
  },
  required: [
    'id', 'template', 'niveau', 'serie', 'matiere', 'numero_chapitre', 'titre_chapitre',
    'accroche', 'duree_heures', 'objectifs_pedagogiques', 'prerequis', 'introduction',
    'problematique', 'schemas', 'diagnostic_quiz', 'sections', 'conclusion', 'vocabulaire',
    'exercices', 'quiz', 'fiche_memo', 'lexique', 'flashcards', 'metadata_future'
  ]
};

function buildSvtPrompt(lesson, num) {
  const examLabel = lesson.classId === '3eme' ? 'BFEM' : lesson.classId === 'terminale' ? 'BAC' : 'devoir surveillé';
  return `Tu es un professeur agrégé de SVT et auteur de manuels scolaires scientifiques au Sénégal pour **DaradjiSN**.
Rédige une leçon complète au **TEMPLATE ÉDITORIAL MANUEL SVT** (\`template: "svt_manuel"\`), 100 % originale, rigoureuse et conforme au programme officiel du Sénégal (MEN / DEMSG).

LEÇON CIBLE :
- Classe : ${lesson.classId} (${examLabel}) | Série : ${lesson.series || 'Tronc Commun'}
- Partie officielle : ${lesson.part || 'Programme officiel SVT'}
- Leçon n° ${num} : ${lesson.title}
- Objectifs : ${(lesson.objectives || []).join(' ; ')}

STRUCTURE OBLIGATOIRE :
1. **Présentation** : \`accroche\` (3-4 lignes concrètes), 3 \`objectifs_pedagogiques\` clairs, 3 \`prerequis\`.
2. **1. Introduction** : 2 paragraphes fluides avec mots-clés en **gras** + \`problematique\` explicite.
3. **2. Développement** : 3 grandes parties (\`I.\`, \`II.\`, \`III.\`) découpées en sous-parties (\`A.\`, \`B.\`, \`C.\`) avec de vrais paragraphes rédigés et les 3 types d'encadrés \`encadres_svt\` :
   - \`definition\` (notion clé scientifique),
   - \`synthese\` (bilan / à retenir),
   - \`attention\` (piège d'examen ou lien santé Sénégal / Afrique de l'Ouest).
4. **Schémas légendés (\`schemas\`)** : 2 à 3 schémas scientifiques au format \`{ id, titre, type: "svg", svgCode, legende: [{ num, label }] }\`, référencés par \`schema_ids\` dans les sous-sections concernées. Chaque SVG doit avoir un \`viewBox\` responsive, des couleurs scientifiques douces, des pastilles numérotées et des textes portant \`class="svt-label-text"\` (pour le mode schéma muet).
5. **3. Conclusion** : 2 paragraphes (synthèse + transition vers la leçon suivante).
6. **Vocabulaire** : 6 à 8 entrées \`{ mot, sens }\` alimentant le tableau 2 colonnes.
7. **Évaluation** : 3 \`diagnostic_quiz\`, 5 à 6 \`exercices\` corrigés (dont sujets type ${examLabel}), 10 à 12 \`quiz\`, 6 \`fiche_memo\`, 6 \`lexique\`, 6 \`flashcards\` (\`{ tag, front, back }\`).
8. Zéro emoji brut, zéro mention de plateforme tierce. Mets \`template: "svt_manuel"\` et \`metadata_future: { "wolof_pret": false }\`.`;
}

function buildPrompt(lesson, num) {
  const isScience = ['mathematiques', 'physique-chimie', 'svt'].includes(lesson.subjectId);
  const examLabel = lesson.classId === '3eme' ? 'BFEM' : lesson.classId === 'terminale' ? 'BAC' : 'devoir surveillé';

  return `Tu es un professeur agrégé et auteur de manuels scolaires de référence au Sénégal pour **DaradjiSN**.
Rédige un chapitre **EXHAUSTIF, APPROFONDI ET DE QUALITÉ MANUEL SCOLAIRE** (au même niveau de richesse qu’un cours complet de 15 pages, ZÉRO résumé superficiel), strictement conforme au programme officiel du Ministère de l’Éducation nationale du Sénégal (DEMSG / MEN).

CHAPITRE CIBLE :
- Classe : ${lesson.classId} (${examLabel})
- Matière : ${lesson.subjectId}
- Série : ${lesson.series || 'Tronc Commun'}
- Partie officielle : ${lesson.part || 'Programme officiel'}
- Chapitre n° ${num} : ${lesson.title}
- Description officielle : ${lesson.description || ''}
- Objectifs officiels : ${(lesson.objectives || []).join(' ; ')}

EXIGENCES DE PROFONDEUR OBLIGATOIRES (STANDARD COMPLET DARADJISN) :
1. **Petit test de départ (\`diagnostic_quiz\`)** : exactement 3 questions rapides sur les prérequis avec explication claire.
2. **Architecture hiérarchique dense (\`sections\` + \`sous_sections\`)** :
   - **3 à 4 grandes parties**, chacune contenant **2 à 3 sous-sections numérotées** (\`1.1\`, \`1.2\`, \`1.3\`, \`2.1\`… — vise **9 à 11 sous-sections au total**).
   - Dans CHAQUE sous-section : **2 à 3 vrais paragraphes rédigés** expliquant le *pourquoi* et le *comment* (pas de simples phrases courtes), plus :
     * \`formules\` (en LaTeX pur, sans \`$\` externes) lorsque pertinent,
     * au moins **1 \`tableau\` récapitulatif** (valeurs usuelles, formes indéterminées, comparaisons ou chronologie),
     * au moins **2 \`demonstration\`** rigoureuses ou justifications clés dans le chapitre,
     * des encadrés \`methode\` numérotés,
     * **1 à 2 \`exemples_resolus\` pas à pas** par sous-section majeure avec conclusion vérifiée,
     * un encadré \`attention\` ciblant les vrais pièges d’examen (${examLabel}).
3. ${isScience ? '**LaTeX rigoureux** : toutes les formules dans le texte avec `$...$` (inline) ou `$$...$$` (bloc). Dans le tableau `formules`, écris le LaTeX brut sans délimiteurs externes. Vérifie chaque signe, borne, domaine et calcul.' : '**Rigueur académique Lettres/SH** : problématique explicite, définitions conceptuelles précises, citations/auteurs africains et universels, repères datés et méthodologie complète.'}
4. **Exercices corrigés (\`exercices\`)** : **5 à 6 exercices progressifs** (\`Application\`, \`Approfondissement\`, \`Sujet_Examen\`) avec énoncés complets (contextes sénégalais réalistes : Dakar, Thiès, Saint-Louis, FCFA quand adapté) et corrigés rédigés étape par étape. Mets \`necessite_schema: true\` (+ \`description_schema\`) dès qu’une figure/courbe/circuit/carte est nécessaire.
5. **Auto-évaluation & Révision** : **10 à 12 QCM** progressifs (\`quiz\`), **6 à 8 points \`fiche_memo\`**, **6 à 8 termes \`lexique\`** et **exactement 6 \`flashcards\`** Recto/Verso.
6. **Règles de forme impératives** :
   - \`flashcards\` : tout LaTeX du recto ou du verso est obligatoirement encadré par \`$...$\` (ex. \`$V = \\frac{1}{3} \\times \\mathcal{A} \\times h$\`), jamais de LaTeX brut.
   - \`demonstration\` : \`titre\` COURT (8 à 10 mots maximum, sans phrase de démonstration) ; le raisonnement va uniquement dans \`etapes\` (une phrase par étape) et \`conclusion\`, avec le LaTeX entre \`$...$\`.
7. Zéro emoji brut, zéro mention de plateforme tierce. Mets \`metadata_future: { "wolof_pret": false }\`.
8. **Mise en page manuel (rendu propre)** :
   - Formules chimiques en LaTeX droit avec indices : \`$\\mathrm{CH}_4$\`, \`$\\mathrm{C}_n\\mathrm{H}_{2n+2}$\`, flèches \`\\longrightarrow\` dans des \`$...$\` ou dans \`formules\` (jamais de \`CH_4\` ni \`->\` bruts dans le texte).
   - Une équation ou une étape par entrée : jamais de liste compressée sur une seule ligne (\`- a - b - c\` ou \`1) a 2) b 3) c\`). Pour une liste à puces, sépare les éléments par un retour à la ligne commençant par \`- \` ; pour des étapes, utilise \`etapes\` (listes numérotées).
   - Pas de MOTS EN TOUT MAJUSCULES : écris les notions clés en gras Markdown (\`**combustion complète**\`, \`**toxique**\`).
   - Pas de point isolé après un bloc \`$$...$$\`.
   - Tableaux comparatifs à 3 ou 4 colonnes quand on compare des familles ou des notions.`;
}

const KEEP_UPPERCASE = new Set([
  // Examens / éducation
  'BFEM', 'BAC', 'QCM', 'MEN', 'UCAD', 'ENSAE', 'DEXCO', 'CFPT', 'CNTS', 'CNLS', 'CNTP', 'SOCAS',
  // Sénégal / Afrique
  'FCFA', 'UEMOA', 'CEDEAO', 'SENELEC', 'SONES', 'ASER', 'ASUFOR', 'AIBD', 'ANSD', 'BCEAO', 'OMVS', 'IPRES', 'SAED', 'AEUMC', 'OEACP', 'PAIGC', 'FRELIMO', 'FNLA', 'GPRA', 'FEANF', 'SCOA', 'CFAO', 'SFIO', 'AOF', 'CEMAC', 'COMESA', 'AFCON', 'FILDAK',
  // International
  'URSS', 'OTAN', 'ONU', 'OMS', 'UNESCO', 'UNICEF', 'PNUD', 'CNUCED', 'ECOSOC', 'OCDE', 'OPEP', 'GIEC', 'BRICS', 'GAFAM', 'BATX', 'GATT', 'ALENA', 'ACEUM', 'ASEAN', 'ANASE', 'APEC', 'AUKUS', 'ANZUS', 'CECA', 'CAEM', 'OECE', 'NOEI', 'NSDAP', 'SALT', 'DUDH', 'JICA', 'USAID', 'AGOA', 'AIIB', 'CPLP', 'CJUE', 'CICAD', 'BIRD', 'NASA', 'CRUA',
  // Sciences / divers
  'SAR', 'GTA', 'ADN', 'ARN', 'ATP', 'LED', 'TGV', 'PIB', 'IDH', 'SVT', 'PVC', 'TNT', 'HTML'
]);

/** Titres et libellés structurels : jamais retouchés (les majuscules y sont voulues). */
const TITLE_KEYS = new Set(['titre', 'title', 'titre_chapitre', 'titre_section', 'label', 'intitule', 'numero', 'type_exercice', 'partie']);

/** Matières dont les majuscules sont pédagogiques (mots anglais mis en évidence). */
const SKIP_CAPS_SUBJECTS = new Set(['anglais']);

// Frontières Unicode (et non \b) : un mot accentué n'est jamais coupé (« DÉTAILLÉ », « ÉCONOMIE »).
const SHOUTING_WORD = /(?<![\p{L}\p{M}\p{N}_])\p{Lu}{4,}(?![\p{L}\p{M}\p{N}_])/gu;

/** Adoucit les mots criards en TOUT MAJUSCULES (hors LaTeX, sigles protégés) en gras Markdown. */
function softenShoutingCaps(text) {
  return String(text)
    .split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$)/g)
    .map((part, i) =>
      i % 2 === 1
        ? part
        : part.replace(SHOUTING_WORD, (w) => (KEEP_UPPERCASE.has(w) ? w : `**${w.toLowerCase()}**`))
    )
    .join('');
}

/**
 * Normalise le formatage éditorial d'un chapitre généré (récursif sur toutes les chaînes).
 * @param {*} node
 * @param {{matiere?: string}} [opts] matière (slug) du chapitre ; « anglais » désactive l'adoucissement des majuscules.
 */
export function normalizeChapterFormatting(node, opts = {}, key = '') {
  if (typeof node === 'string') {
    const skipCaps = TITLE_KEYS.has(key) || SKIP_CAPS_SUBJECTS.has(String(opts.matiere || '').toLowerCase());
    return (skipCaps ? node : softenShoutingCaps(node))
      .replace(/(\$\$[\s\S]*?\$\$)\s*\.(?=\s|$)/g, '$1')
      .replace(/\*\*\*\*/g, '**');
  }
  if (Array.isArray(node)) return node.map((v) => normalizeChapterFormatting(v, opts, key));
  if (node && typeof node === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      out[k] = ['id', 'type', 'niveau', 'serie', 'matiere'].includes(k) ? v : normalizeChapterFormatting(v, opts, k);
    }
    return out;
  }
  return node;
}

async function generateWithRetry(ai, params, maxRetries = 5) {
  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      const msg = String(err?.message || err);
      const isTransient = msg.includes('503') || msg.includes('429') || msg.includes('UNAVAILABLE') || msg.includes('fetch failed');
      if (!isTransient || attempt === maxRetries) throw err;
      const waitMs = attempt * 5000;
      console.log(`   -> API occupée (${attempt}/${maxRetries}), pause ${waitMs / 1000}s...`);
      await sleep(waitMs);
    }
  }
}

const PART1_KEYS = ['id', 'niveau', 'serie', 'matiere', 'numero_chapitre', 'titre_chapitre', 'duree_heures', 'objectifs_pedagogiques', 'prerequis', 'diagnostic_quiz', 'sections'];
const PART2_KEYS = ['exercices', 'quiz', 'fiche_memo', 'lexique', 'flashcards', 'metadata_future'];

function subSchema(keys) {
  return {
    type: Type.OBJECT,
    properties: Object.fromEntries(keys.map((k) => [k, DEEP_CHAPTER_SCHEMA.properties[k]])),
    required: keys
  };
}

/**
 * Génération « en deux temps » (--deux-temps) pour les chapitres dont la réponse JSON est tronquée :
 * 1) cours (diagnostic + sections), 2) évaluation (exercices, quiz, fiche, lexique, flashcards),
 * le 2e appel recevant le plan du cours pour rester cohérent. Fusionne les deux JSON.
 */
async function generateTwoPass(ai, model, basePrompt) {
  const call = async (prompt, schema) => {
    const res = await generateWithRetry(ai, {
      model,
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: { responseMimeType: 'application/json', responseSchema: schema, temperature: 0.25, maxOutputTokens: 32768 }
    });
    return JSON.parse(res.text || '{}');
  };

  const part1 = await call(
    `${basePrompt}\n\n**GÉNÉRATION EN DEUX TEMPS : PARTIE 1/2.** Produis UNIQUEMENT les champs : ${PART1_KEYS.join(', ')}. N'écris PAS exercices, quiz, fiche_memo, lexique, flashcards ni metadata_future (ils viendront dans la partie 2). Respecte les règles de forme (LaTeX entre $...$, titres de démonstration courts).`,
    subSchema(PART1_KEYS)
  );

  const plan = (part1.sections || [])
    .map((sec) => `- ${sec.titre} : ${(sec.sous_sections || []).map((ss) => `${ss.numero} ${ss.titre}`).join(' ; ')}`)
    .join('\n');

  const part2 = await call(
    `${basePrompt}\n\n**GÉNÉRATION EN DEUX TEMPS : PARTIE 2/2.** Le cours (partie 1) est déjà rédigé avec ce plan :\n${plan}\n\nProduis UNIQUEMENT les champs : ${PART2_KEYS.join(', ')}, strictement cohérents avec ce plan et avec les notions réellement traitées. N'écris PAS sections ni diagnostic_quiz. Respecte les règles de forme (flashcards avec LaTeX entre $...$).`,
    subSchema(PART2_KEYS)
  );

  return { ...part1, ...part2 };
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY manquante dans .env');

  const niveau = slugify(getFlag(process.argv, '--niveau'));
  const matiere = slugify(getFlag(process.argv, '--matiere'));
  const onlyId = getFlag(process.argv, '--id');
  const limit = Number(getFlag(process.argv, '--limit') || 0);
  const force = process.argv.includes('--force');
  const twoPass = process.argv.includes('--deux-temps'); // 2 appels (cours puis évaluation) si la réponse est tronquée

  if (!niveau || !matiere) {
    console.error('Usage : node scripts/enrich-from-curriculum.mjs --niveau <terminale> --matiere <mathematiques> [--id <lessonId>] [--limit N] [--force]');
    process.exit(1);
  }

  const { INITIAL_LESSONS } = await import('../src/data/lessons.source.js');
  const candidates = INITIAL_LESSONS.filter(
    (l) =>
      l.isDemo !== true && // jamais de quota API sur les leçons de démonstration
      (!l.categoryId || l.categoryId === 'cours') &&
      slugify(l.classId) === niveau &&
      slugify(l.subjectId) === matiere &&
      (!onlyId || l.id === onlyId)
  );

  const toProcess = candidates.filter((l) => {
    if (force) return true;
    const subCount = (l.sections || []).reduce((a, s) => a + (s.subsections?.length || 0), 0);
    const hasDiag = (l.diagnosticQuiz || []).length >= 3;
    const hasFlash = (l.flashcards || []).length >= 4;
    return !(subCount >= 6 && hasDiag && hasFlash);
  });

  const batch = limit > 0 ? toProcess.slice(0, limit) : toProcess;
  console.log(`\n=== DaradjiSN · Standard COMPLET « Racine carrée » · ${niveau.toUpperCase()} ${matiere} (${batch.length}/${candidates.length} chapitres) ===\n`);

  if (batch.length === 0) {
    console.log('Tous les chapitres ciblés sont déjà au standard complet !');
    return;
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const outDir = path.join(GENERATED_ROOT, niveau, matiere);
  await fs.mkdir(outDir, { recursive: true });

  let generated = 0;
  let skipped = 0;
  let errors = 0;

  for (let i = 0; i < batch.length; i += 1) {
    const lesson = batch[i];
    const numMatch = String(lesson.id || '').match(/-(\d{2})-/);
    const num = numMatch ? Number(numMatch[1]) : candidates.indexOf(lesson) + 1;
    const outFile = path.join(outDir, `${lesson.id}.json`);

    if (!force) {
      try {
        const existing = JSON.parse(await fs.readFile(outFile, 'utf-8'));
        const subCount = (existing.sections || []).reduce((a, s) => a + (s.sous_sections?.length || 0), 0);
        if (subCount >= 6 && (existing.diagnostic_quiz || []).length >= 3) {
          skipped += 1;
          console.log(`[${i + 1}/${batch.length}] Ignoré (déjà standard complet) : ${lesson.id}`);
          continue;
        }
      } catch {
        // pas encore généré au standard complet
      }
    }

    console.log(`[${i + 1}/${batch.length}] Rédaction approfondie : ${lesson.id} — ${lesson.title}`);
    try {
      const isSvt = matiere === 'svt';
      let chapter;
      if (twoPass && !isSvt) {
        chapter = await generateTwoPass(ai, model, buildPrompt(lesson, num));
      } else {
        const res = await generateWithRetry(ai, {
          model,
          contents: [{ role: 'user', parts: [{ text: isSvt ? buildSvtPrompt(lesson, num) : buildPrompt(lesson, num) }] }],
          config: {
            responseMimeType: 'application/json',
            responseSchema: isSvt ? SVT_MANUAL_SCHEMA : DEEP_CHAPTER_SCHEMA,
            temperature: 0.25,
            maxOutputTokens: 16384
          }
        });
        chapter = JSON.parse(res.text || '{}');
      }
      chapter.id = lesson.id;
      if (isSvt) chapter.template = 'svt_manuel';
      chapter.niveau = niveau;
      chapter.matiere = matiere;
      chapter.serie = lesson.series || chapter.serie || 'Tronc Commun';
      chapter.partie = lesson.part || chapter.partie || 'Programme officiel';
      chapter.numero_chapitre = num;
      chapter.titre_chapitre = lesson.title;
      chapter.metadata_future = { wolof_pret: false };

      await fs.writeFile(outFile, JSON.stringify(normalizeChapterFormatting(chapter, { matiere }), null, 2), 'utf-8');
      generated += 1;
      const subCount = (chapter.sections || []).reduce((a, s) => a + (s.sous_sections?.length || 0), 0);
      console.log(
        `   -> OK (${chapter.sections?.length || 0} parties, ${subCount} sous-sections, ${chapter.diagnostic_quiz?.length || 0} diag, ${chapter.exercices?.length || 0} ex., ${chapter.quiz?.length || 0} quiz, ${chapter.flashcards?.length || 0} flashcards)`
      );

      if (i < batch.length - 1) {
        const pauseMs = Math.floor(5500 + Math.random() * 2500);
        await sleep(pauseMs);
      }
    } catch (err) {
      errors += 1;
      console.error(`   -> ERREUR sur ${lesson.id} : ${err.message || err}`);
      await sleep(5000);
    }
  }

  const totalIndexed = await rebuildGeneratedIndex();
  console.log(`\n=== Bilan ${niveau.toUpperCase()} ${matiere} ===`);
  console.log(`Générés : ${generated} | Ignorés : ${skipped} | Erreurs : ${errors} | Index total : ${totalIndexed} chapitres`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('[ERREUR FATALE]', err.message || err);
    process.exit(1);
  });
}
