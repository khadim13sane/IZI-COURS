# Audit du contenu pédagogique : 3ème et Terminale

Date : 2026-12-29. Périmètre : cours, exercices, TD et annales (BFEM pour la 3ème, Baccalauréat pour la Terminale).
Méthode : analyse automatisée des données (`src/data`, corrigés serveur dans `frontend/src/lib/server/corriges`), validation de toutes les formules avec KaTeX 0.16.11, et test de rendu réel dans Chrome pour les cas douteux. Aucune relecture pédagogique manuelle : cet audit mesure la structure, la cohérence et la technique, pas la justesse scientifique des contenus.

## 1. Chiffres clés

| | 3ème | Terminale |
|---|---|---|
| Leçons de cours (hors démos) | 100 | 170 |
| Exercices (avec corrigé) | 591 | 1 020 |
| Questions de quiz (4 options) | 1 206 | 2 040 |
| Formules LaTeX | 8 142 | 18 015 |
| Sujets d'annales | 48 (BFEM 2020-2025) | 116 (Bac 2020-2026) |
| TD | 100 (générés depuis les exercices) | 170 (idem) |

Points solides : aucune leçon sans description, objectifs, quiz diagnostique, flashcards, exercices ou corrigés ; aucun quiz à index de bonne réponse invalide ; aucun corrigé vide ; aucun doublon de titre ; numérotation des chapitres continue ; aucun emoji dans les leçons ; toutes les annales ont un corrigé serveur quand elles sont marquées « corrigé serveur » (aucune incohérence) ; les 5 714 formules des annales compilent sans erreur.

## 2. Problèmes à corriger (par priorité)

### P1. Formules de température cassées (confirmé dans le navigateur)
`25\,^\circ\text{C}` et `25\,^{\circ}\text{C}` font échouer KaTeX (« Got group of unknown type: internal ») : la formule s'affiche en rouge. Mesuré dans Chrome sur le site réel :

| Leçon | Formules en erreur affichées |
|---|---|
| tle-pc-20-autoprotolyse-ph | 25 |
| tle-svt-06-conduction-influx | 13 |
| tle-pc-21-acide-fort-base-forte | 7 |
| 3eme-pc-09-acides-bases | 5 |
| 3eme-pc-07, 3eme-pc-08, 3eme-svt-05, tle-maths-08 | 3 à 4 chacune |

Étendue : 8 leçons en 3ème (36 formules) et 15 en Terminale (76 formules) selon l'analyse ; le rendu réel confirme le défaut. Cause : `\,` suivi d'un exposant sans base. Correction simple et sûre : remplacer `\,^{\circ}` et `\,^\circ` par `^{\circ}` (ou `\,{}^{\circ}`) dans les JSON/leçons concernés. Les 3 formules de 3ème maths (`\<`, `\iv`, `\dc`) sont de vraies fautes de frappe (3eme-maths-05 et 3eme-maths-12) ; le moteur de rendu maison les masque dans le navigateur, mais elles sont à corriger à la source.

### P2. Quiz : la bonne réponse est presque toujours B
| | A | B | C | D |
|---|---|---|---|---|
| 3ème | 13 % | **65 %** | 20 % | 2 % |
| Terminale | 9 % | **74 %** | 16 % | 0 % |

De plus, la bonne réponse est la plus longue dans 50 % (3ème) et 58 % (Terminale) des cas, contre 25 % attendus au hasard. Un élève qui répond « B » ou « la plus longue » obtient la majorité des points sans connaître le cours : le quiz perd sa valeur d'évaluation. Correction : mélanger les options de façon aléatoire à la génération (ou à l'affichage) et équilibrer la longueur des distracteurs. 17 questions sont aussi dupliquées entre chapitres (9 en 3ème, 8 en Terminale).

### P3. Les corrigés de TD (Pass) sont lisibles gratuitement dans les leçons
Les TD sont construits à partir des exercices des leçons (`buildTdFromLesson`). Les corrigés TD sont retirés des données et servis par izikit avec vérification du Pass. Mais les mêmes exercices, avec leur correction « pas à pas », sont affichés librement dans la leçon (`lessonView.js`, bouton « Afficher la correction détaillée »), et `lessons.js` embarque ces solutions côté client. Résultat : le verrou du Pass sur les corrigés de TD est contournable pour les 591 + 1 020 exercices. À trancher côté produit : soit les corrections d'exercices de leçon restent gratuites (alors un TD ne devrait pas se vendre comme corrigé exclusif), soit elles passent aussi par le serveur.

### P4. Annales : 35 sujets du Bac sans contenu structuré
35 des 116 sujets du Bac (30 %) n'ont aucun exercice structuré : ce sont des imports PDF (`*-official-pdf`, anglais, français, 2024 notamment). Dans l'app ils ne proposent donc qu'un document, sans exercices découpés, sans corrigé interactif. Leurs pages SEO n'ont pas de « Plan de l'épreuve ». Côté BFEM, tous les sujets sont structurés.

### P5. Libellés trompeurs dans les annales
70 des 164 sujets (54 Bac, 16 BFEM) sont des « sujets d'entraînement type BAC/BFEM · corrigé DaradjiSN » et non des épreuves officielles, mais ils sont titrés « Annales du BFEM ... Session 2025 » / « BAC 2025 ». Le libellé source est affiché dans l'app, mais pas dans le titre. Risque de confusion pour l'élève (et de réclamation). Recommandation : faire apparaître « sujet d'entraînement » dans le titre et dans les titres SEO.

### P6. Métadonnées de série incohérentes
- 3ème : 53 leçons (anglais 21, histoire 22, géographie 10) n'ont aucun champ `series`, les autres matières portent « Tronc commun (BFEM) ». Elles n'ont pas non plus de `categoryId` (voir P9).
- Terminale : 4 écritures différentes pour les séries en maths (« L, S1-S3, S2-S4 », « S1-S3, S2-S4 », « L, S2-S4 », « S1-S3 »), 3 en SVT, 3 en anglais. Un filtre par série est fragile avec des chaînes libres.
- Les annales du Bac couvrent les séries F6, G, STIDD, STEG et LA, qui n'ont ni cours ni TD. L'économie (série G) a 4 annales mais la Terminale n'a pas de matière « économie » dans `curriculum.js`.

### P7. Déséquilibre de longueur entre matières (Terminale et 3ème)
Mots par leçon (moyenne) : philosophie 2 073, histoire 2 263, géographie 2 209, français 1 960 ; mais **physique-chimie 860 et SVT 838** en Terminale (les plus courtes : 669 à 710 mots), et SVT 3ème 1 048 contre 1 700 à 1 990 ailleurs. Les chapitres scientifiques de Terminale (58 leçons au total) sont deux fois moins développés que ceux de lettres alors que leur programme est dense. À prioriser pour un enrichissement (voir `scripts/enrich-from-curriculum.mjs`).

**Décision (P7) : à surveiller, aucune modification.** Pilote sur `tle-pc-20-autoprotolyse-ph` (le plus court, 752 mots) avec `enrich-from-curriculum.mjs --force` : +11 % de mots seulement (4 439 → 4 944), 4 parties ramenées à 3, accents presque tous perdus (6 contre 240), formule erronée `0\,055`. Le chapitre existant a déjà 3 à 4 parties, 5 à 6 exercices et 12 quiz : sa brièveté vient de l'écriture par formules, pas d'un manque de structure. Version d'origine rétablie. Ne relancer l'enrichissement qu'avec un prompt qui exige les accents, après un nouveau pilote.

**Second pilote (2026-12-29), sans suite.** Même chapitre, prompt renforcé (accents obligatoires, paragraphes d'au moins 60 mots, calculs à vérifier, ancrage Sénégal) et modèle `gemini-3.8-flash`, les modèles « pro » (`gemini-3.1-pro-preview`, `gemini-2.5-pro`) étant refusés pour ce compte. Trois essais, aucun chapitre exploitable : réponse tronquée à 16 384 jetons en un appel, erreur réseau (`fetch failed`) en deux temps, puis dérive en deux temps (partie « cours » coupée vers 140 000 caractères, soit 4 à 5 fois le chapitre actuel d'environ 30 000). Le chapitre existant est pourtant déjà complet (4 parties, 8 sous-sections, 6 exercices, 12 quiz, 197 formules toutes valides sous KaTeX, 74 accents pour 1 000 mots). **Décision : P7 reste « à surveiller », pas de génération en masse.** Piste plus sûre : ajouts ciblés écrits ou relus à la main (exemples ancrés au Sénégal) sur les chapitres de physique-chimie et de SVT les plus courts. Les sorties du pilote étaient écrites hors du dépôt : aucun chapitre n'a été modifié.

### P8. Détails de contenu
- 7 exercices de Terminale ont un énoncé de moins de 12 mots (ex. `tle-philo-02` : « Sujet : Peut-on tout connaître par la seule raison ? », valable pour une dissertation ; `tle-maths-15` : une seule équation de congruence, valable aussi). Ce sont des énoncés courts légitimes, pas des défauts.
- 8 leçons ont un `$` isolé (symbole du dollar dans un texte, par exemple « 87 000 $ » dans `3eme-geo-05`) : KaTeX peut interpréter la suite comme une formule. À écrire `\$`.
- Double numérotation des titres de sections en Terminale : « 1. 1. Origines historiques... » (visible dans les titres de section). Cosmétique.
- Ancrage Sénégal : 4 leçons de 3ème et 29 de Terminale n'ont aucune référence locale (Dakar, FCFA, etc.), surtout en maths (complexes, arithmétique, espaces vectoriels) et physique-chimie. Dans le reste du corpus, l'ancrage est bien présent (géographie 3ème : 105 occurrences en moyenne).
- 3ème maths : 5 leçons sans `chapterNumber` (les chapitres 1 à 4 et 6), les autres vont de 5 à 13. Pas de bug visible mais l'ordre est à vérifier.
- `3eme__maths.json` (1 leçon) et `3eme__mathematiques.json` (15 leçons) coexistent côté serveur : deux fichiers pour la même matière. Aucun corrigé n'est perdu (les 16 leçons y sont), mais la scission est un piège de maintenance.
- Les « points incohérents » détectés sur 15 annales (philosophie 20 contre 60, français 20 contre 30) sont presque tous des sujets à choix : le total des points de tous les sujets proposés dépasse le barème, ce qui est normal. À ne pas corriger sans vérification.
- Faux positifs écartés : emojis dans 7 annales (symboles de sujets officiels ☀ ✓ ❶ ♂), « à compléter » (consigne d'examen), « À rédiger directement la conclusion » (consigne pédagogique).

**Suites du P8 (corrigé) :** 540 titres de sections à numéro doublé (« 1. 1. ») corrigés dans `src/data/generated/adapter.js` ; montants en dollars des leçons de géographie/histoire écrits « USD » (un `$` isolé était lu comme début de formule ; `\$` n'est pas géré par `mathFormat.js`) ; `3eme__maths.json` fusionné dans `3eme__mathematiques.json` (`split-td-corriges.mjs`). Les 17 questions « dupliquées » étaient des faux positifs (équations proches, seul le signe change). Non traité : l'ancrage Sénégal des leçons de maths et de physique-chimie de Terminale (contenu à rédiger) et le biais « bonne réponse = la plus longue ».

### P9. Bug SEO trouvé pendant l'audit (corrigé)
Mon générateur de pages SEO filtrait `categoryId === 'cours'`, alors que l'app traite l'absence de `categoryId` comme « cours ». Résultat : aucune page SEO pour toute la Terminale (170 leçons) ni pour l'anglais, l'histoire et la géographie de 3ème (53 leçons), ni pour d'autres classes. Corrigé dans `scripts/generate-seo.mjs` : 2 187 pages (au lieu de 998) dont 100 cours et 100 TD en 3ème, 170 cours et 170 TD en Terminale. Les nouvelles pages ne sont pas encore commitées ni déployées.

## 3. Couverture par matière

### 3ème (BFEM)
| Matière | Cours | Exercices par cours | Quiz par cours | Mots/leçon |
|---|---|---|---|---|
| Mathématiques | 13 | 5 | 13 | 1 826 |
| Français | 8 | 6 | 12 | 1 988 |
| Physique-chimie | 11 | 6 | 12 | 1 779 |
| SVT | 15 | 6 | 12 | 1 048 |
| Anglais | 21 | 6 | 12 | 1 866 |
| Histoire | 22 | 6 | 12 | 1 738 |
| Géographie | 10 | 6 | 12 | 1 668 |

### Terminale
| Matière | Cours | Mots/leçon |
|---|---|---|
| Philosophie | 17 | 2 073 |
| Français | 15 | 1 960 |
| Anglais | 23 | 2 009 |
| Histoire | 19 | 2 263 |
| Géographie | 18 | 2 209 |
| Mathématiques | 20 | 1 366 |
| SVT | 30 | 838 |
| Physique-chimie | 28 | 860 |

Chaque leçon a en plus : 3 questions de quiz diagnostique, 6 flashcards, 5 à 10 entrées de lexique, 5 à 8 points de mémo. La régularité parfaite (6 exercices, 12 quiz, 3 diagnostics, 6 flashcards partout) indique une génération par modèle ; c'est un gage de cohérence, mais aussi un risque d'uniformité (voir P2).

### Annales
| Examen | Matière | Sujets | Années | Gratuits |
|---|---|---|---|---|
| BFEM | Mathématiques | 6 | 2020-2025 | 4 |
| BFEM | Physique-chimie | 6 | 2020-2025 | 5 |
| BFEM | SVT | 6 | 2020-2025 | 5 |
| BFEM | Français | 18 | 2020-2025 | 17 |
| BFEM | Histoire-géo | 6 | 2020-2025 | 0 |
| BFEM | Anglais | 6 | 2020-2025 | 4 |
| Bac | Mathématiques | 24 | 2020-2026 | 14 |
| Bac | Physique-chimie | 19 | 2020-2026 | 11 |
| Bac | SVT | 16 | 2020-2026 | 10 |
| Bac | Anglais | 14 | 2022-2026 | 10 |
| Bac | Français | 15 | 2020-2026 | 11 |
| Bac | Philosophie | 13 | 2020-2026 | 7 |
| Bac | Histoire-géo | 11 | 2020-2026 | 5 |
| Bac | Économie | 4 | 2022-2025 | 0 |

Aucune année manquante dans les plages couvertes. Le BFEM d'histoire-géographie n'a aucun sujet gratuit (6 sur 6 payants), ce qui est atypique par rapport aux autres matières.

## 4. TD

Il n'existe pas de TD rédigé à la main pour la 3ème ni la Terminale (les 3 TD « dossier » et le TD « curated » sont en 6ème). Les 100 + 170 TD sont **générés automatiquement** depuis `exercises` : 6 exercices répartis 3 en partie A, 3 en partie B. La rubrique « Méthode » reprend les 3 premiers objectifs de la leçon, ce qui n'est pas une méthode de résolution (à reformuler). Tous ont un corrigé côté serveur (clé `A1`...`B6`).

## 5. Plan d'action proposé

1. Corriger les formules de température (P1) : correction par script, risque faible, gain visible immédiat.
2. Mélanger les options des quiz (P2) : à faire à l'affichage pour ne pas toucher aux données, ou à la génération.
3. Décider la politique des corrigés d'exercices (P3) avant de communiquer sur le Pass.
4. Retitrer les sujets d'entraînement (P5) et traiter les 35 imports PDF du Bac (P4).
5. Normaliser le champ `series` (P6).
6. Enrichir les leçons de SVT et de physique-chimie (P7) : pas de génération automatique (second pilote sans suite) ; ajouts ciblés à la main si souhaité.
7. Commiter et déployer les 2 187 pages SEO corrigées (P9).
