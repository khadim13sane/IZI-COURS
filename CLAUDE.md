# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Daraji (DaradjiSN)** : PWA éducative sénégalaise (collège 6ème→3ème, lycée jusqu'à la Terminale), mobile-first, hors ligne. Vanilla JS en ES modules : pas de bundler, pas de framework, pas de TypeScript, **pas de build, de lint ni de tests**. Le contenu pédagogique est en français.

## Lancer l'app

Site statique à servir depuis la racine (les ES modules interdisent `file://`) :

```bash
./Lancer-Daraji.command            # python3 -m http.server 8765, ouvre le navigateur
python3 -m http.server 8080        # alternative (port utilisé par le propriétaire)
```

Daraji n'a plus de serveur à lui : comptes, progrès, Pass, paiement, assistant IA, espace prof et « À la une » passent par izikit (`frontend/`, voir plus bas). En local, lancer aussi izikit (`pnpm dev`, port 3000) ; Daraji l'appelle sur `http://localhost:3000`. En production, `vercel.json` réécrit `/api/*`, `/_next/*` et les pages d'auth d'izikit (`/login`, `/signup`, `/verify-email`, `/forgot-password`, `/reset-password`) vers le déploiement izikit : même origine, donc ni CORS ni domaine de cookie. Aucun fichier `api/*.js` à la racine : sur Vercel, un fichier existant passerait avant la réécriture. Les `.env*` sont ignorés par git ; `.env` à la racine ne sert qu'aux scripts de contenu (`GEMINI_API_KEY`). `supabase/schema.sql` n'est plus qu'une archive de l'ancien schéma.

## Architecture

- `index.html` charge `src/app.js`, qui contient le **routeur par hash** (`parseHash`) et branche chaque vue de `src/views/` (paires `renderXxxView` / `bindXxxView`). Les composants UI sont dans `src/components/`, l'état (favoris, hors-ligne, progression) dans `src/state/store.js`, le client izikit (`apiClient.js`, `cloud.js`) et l'accès « Pass » dans `src/lib/`.
- CSS : `styles/` (tokens → base → layout → components) plus `src/styles/`. Les formules LaTeX (`$...$`, `$$...$$`) passent par `src/utils/mathFormat.js`.
- `sw.js` : service worker avec `CACHE_NAME` (`daraji-cache-vNNN`) et une liste `ASSETS` précachée. **Incrémenter `CACHE_NAME` après toute modification d'un fichier servi**, sinon les clients gardent l'ancienne version. Ajouter les nouveaux fichiers à `ASSETS`.

### Paiement et accès Pass

Les cours, fiches mémo et un quiz par chapitre sont gratuits. Le **Pass Daraji** (`hasActivePass()` dans `src/lib/passAccess.js`) verrouille l'Assistant IA, les corrigés de TD et les corrigés d'annales ; le refus ouvre `passPaywallModal.js`. Le paiement passe par izikit : `startPassCheckout` (`src/lib/cloud.js`) appelle `/api/daraji/payments/checkout`, qui crée une souscription `PENDING` puis renvoie l'URL de la page hébergée (Wave, Orange Money, carte). Prestataire : **Moneriz** dès que `MONERIZ_SECRET_KEY` est défini (tentative enregistrée avant l'appel, clé d'idempotence, reprise sans double paiement), sinon **Moneroo** (prévu une fois la société immatriculée). Le Pass n'est jamais activé sur la foi du retour navigateur : le webhook signé l'active (`/api/webhooks/moneriz`, un événement traité une seule fois via `WebhookLog`, ou `/api/webhooks/moneroo`). Si le webhook Moneriz s'est perdu, izikit lit lui-même la session chez Moneriz avec la clé secrète (`moneriz-reconcile.ts`, à la création d'un paiement et dans `/api/daraji/session` pendant 24 h) et active le Pass si elle est payée et correspond exactement à la tentative. Changer l'adresse du webhook chez Moneriz génère un nouveau secret `whsec_` : le reporter dans `.env.local` et dans Vercel. Le retour arrive sur l'accueil de Daraji avec `?paiement=moneriz|moneroo&commande=<id de la souscription>` et ouvre `#/paiement/retour` (`paiementRetourView.js`) : la page relit `GET /api/daraji/payments/return?commande=…`, qui ne répond « active » que pour une souscription ACTIVE non expirée de cet élève et de cette commande (prénom, formule, montant et date viennent de la base), sinon écran d'attente ou d'échec ; en cas de webhook perdu, même rapprochement Moneriz limité que `/api/daraji/session`. Un abandon (`annule=1`) renvoie sur `#/pass`. L'Assistant IA (`/api/daraji/ai-chat`, Gemini sinon OpenAI) est réservé au Pass actif et aux administrateurs, sans limite ; le serveur le vérifie aussi.

### Pipeline de données des leçons (à lire avant de toucher au contenu)

`src/data/lessons.source.js` (source complète, non servie) produit `INITIAL_LESSONS` en fusionnant deux sources :
1. Leçons écrites à la main : `src/data/lessons-<niveau>-<matiere>-partN.js` (≈100 fichiers). `curriculum.js` décrit classes, matières et séries ; les leçons `isDemo: true` sont des démos.
2. Chapitres « enrichis » générés : JSON dans `src/data/generated/<niveau>/<matiere>/`, **embarqués dans `src/data/generated/index.js`** (auto-généré, ne pas éditer à la main) puis convertis par `src/data/generated/adapter.js` (`adaptGeneratedChapterToLesson`). `mergeGeneratedLessons` associe un chapitre généré à une leçon de base par `id` ou par numéro de chapitre, et le généré remplace la leçon de base.

**Corrections d'exercices (Pass)** : l'app ne lit pas `lessons.source.js` mais `lessons.js`, qui charge `publicLessons.generated.js` (mêmes leçons, sans `exercises[].solution`, avec `corrigesServeur: true`) puis équilibre la position des bonnes réponses des quiz (`quizBalance.js`). `lessons.source.js`, les `lessons-*.js` et `generated/` sont redirigés par `vercel.json` (jamais servis). **Après toute modification d'une leçon, relancer dans cet ordre** : `node scripts/split-td-corriges.mjs` (corrections → serveur) puis `node scripts/split-lessons-corriges.mjs` (leçons publiques ; `--check` pour vérifier). Les scripts d'écriture (`enrich-from-curriculum`, `batch-extract`) et `split-*` lisent la source ; l'app, `generate-seo.mjs` et les vues lisent `lessons.js`. Ne jamais importer `lessons.source.js` ni `lessons-*.js` depuis `src/` (hors `lessons.source.js`) : ce serait ré-exposer les corrections. Le test `frontend/src/lib/server/corriges/td.test.ts` vérifie qu'aucune correction n'est restée dans le fichier public.

Piège : modifier un JSON de `generated/` ne change rien dans l'app tant que `index.js` n'est pas reconstruit. `enrich-from-curriculum.mjs` et `extract-chapitre.mjs` le reconstruisent à chaque exécution (même en cas d'échec), ce qui produit un énorme diff ; `normalize-existing-chapters.mjs` ne le reconstruit pas. Le rendu des champs enrichis passe par `adapter.js` → `lessonView.js` / `pedagogicalBox.js` ; un nouveau champ de schéma doit être ajouté aux trois.

### Annales : sources et corrigés payants

Les sources complètes (corrigés compris) sont `src/data/annales.source.js` et `src/data/annales/{bfem,bac}/` ; `vercel.json` les redirige, elles ne sont pas servies. L'app importe `src/data/annales.js`, qui réexporte `annales-publiques.generated.js` : les épreuves gratuites (`isFree`) y sont entières, celles qui sont payantes n'ont plus leurs corrigés (`corrigesServeur: true`). Ces corrigés sont des JSON de `frontend/src/lib/server/corriges/annales/`, servis par `GET /api/daraji/corriges/annale/:id` après vérification du Pass ou du rôle admin (`src/lib/corriges.js` côté Daraji). **Après toute modification d'un fichier d'annales, relancer `node scripts/split-annales-corriges.mjs`** (`--check` pour vérifier). Les aides pures (`normalizeSubjectKey`…) sont dans `src/data/annales/helpers.js`.

**Officiel ou entraînement** : `isOfficialAnnale` (`src/data/annales/helpers.js`) distingue les sujets réels (PDF de l'Office du Bac, sujets MEN/DEXCO) des sujets d'entraînement rédigés par DaradjiSN (`sourceNotice` contenant « DaradjiSN »). L'app les range dans deux sections (« Sujets officiels » puis « Sujets d'entraînement DaradjiSN ») et le lecteur affiche un bandeau « non officiel » : ne jamais présenter un sujet d'entraînement comme officiel (les anciens identifiants `…-officiel` sont trompeurs mais conservés pour ne pas casser les liens). Les PDF officiels 2025–2026 viennent de `node scripts/generate-official-pdf-2025-2026.mjs` (catalogue `scripts/officedubac-catalog.json`) : il écrit `bac/bac-official-pdf-2025-2026.js`, crée les annales `official-pdf` manquantes et rattache aux épreuves transcrites leur PDF (`BAC_OFFICIAL_PDF_LINKS`). `scripts/generate-official-pdf-complements.mjs` (table SPECS à la main) ajoute des PDF 2023–2025 que le catalogue ne rattache pas seul (série absente) et les maths 2020–2022 (S1 2020-2021, S2 2020-2022) en copies des sujets de l'Office hébergées par Groupe Réussite, vérifiées page 1, étiquetées comme copies ; un sujet d'entraînement disparaît dès qu'un sujet officiel couvre même année, matière et série (`BAC_TRAINING_DEDUPED`). Office du Bac ne publie rien avant 2023 ; aucun PDF officiel du BFEM n'a été trouvé (PrépaBFEM/SENPROF n'est qu'en HTML).

**Sujets PDF officiels transcrits** : pour quelques sujets du Bac (`format: 'official-pdf'`), l'énoncé est transcrit question par question (`src/data/annales/bac/bac-official-transcriptions.js`, rattaché dans `bac/index.js` avec `corrigesTranscritsPayants: true`). Le PDF officiel et son corrigé restent gratuits (`isFree`) ; le corrigé transcrit (`solution`, `finalResult`) part côté serveur comme celui d'une annale payante et n'est chargé qu'au clic (`renderTranscribedCorrection` dans `annalesReader.js`, sans ouverture automatique de la modale). Les figures ne sont pas transcrites (`notTranscribed`, voir le PDF). Le fichier a été relu et corrigé à la main (données d'énoncé manquantes, erreurs de calcul, erreurs du corrigé officiel) : ne plus le régénérer avec `import-transcription.mjs`, qui écraserait ces corrections. Contrôle d'un nouveau sujet : comparer les nombres du PDF à ceux de la transcription, recalculer les résultats, vérifier le rendu KaTeX. Production : `node scripts/transcribe-annale-pdf.mjs --sujet s.pdf --corrige c.pdf --out r.json` (Gemini, un appel par sujet, relecture humaine obligatoire) puis `node scripts/import-transcription.mjs --id <idAnnale> --json r.json` (régénère le fichier de transcriptions) puis `split-annales-corriges.mjs`.

### TD : corrigés payants

Les énoncés de TD restent dans l'app ; leurs corrigés non. `src/data/tdData.js` lit `td-publics.generated.js` (TD du dossier et TD rédigé à la main, sans corrigés) et retire le corrigé des TD construits à partir des leçons (`stripTdSolutions`). Les corrigés sont des JSON de `frontend/src/lib/server/corriges/td/` (un par classe et matière, clés `A1`, `B7`…), servis par `GET /api/daraji/corriges/td/:id` (id = leçon) après vérification du Pass ou du rôle admin ; `tdView.js` les charge via `src/lib/corriges.js`. Les sources complètes sont `src/data/td-sources/` (redirigées par `vercel.json`) et les exercices des leçons. **Après toute modification d'un exercice de leçon ou d'un fichier de `td-sources/`, relancer `node scripts/split-td-corriges.mjs`** (`--check` pour vérifier). Les corrections des exercices **dans les leçons** sont les mêmes que celles des TD et passent aussi par izikit : `lessonView.js` les charge via `loadTdCorrections` (clé `L<n>`, sinon `lessonExerciseKey`, voir `tdBuild.js`), compte et Pass exigés, comme `tdView.js`.

### Référencement (SEO)

Le routeur par hash n'est pas indexable par Google : `node scripts/generate-seo.mjs` génère donc des pages statiques `cours/<classe>/<matiere>/<leçon>/index.html` (titre, description, JSON-LD, fil d'Ariane, lien vers l'app), `sitemap.xml` et `robots.txt` (domaine : `SITE_URL`, défaut `https://daradjisn.com`). Ces fichiers sont versionnés : **relancer le script après tout ajout ou renommage de leçon**. `src/utils/seo.js` met à jour titre, description et canonical selon la route de l'app.

### Génération de contenu (scripts/, Node ESM, clé `GEMINI_API_KEY` dans `.env`)

```bash
# Un chapitre (ajouter --force pour régénérer un fichier existant ; sans --id : toute la matière)
node scripts/enrich-from-curriculum.mjs --niveau 3eme --matiere histoire --id 3eme-hist-01-decouvertes-mutations

# Nettoyage éditorial des JSON existants, sans API (toujours commencer par --dry-run)
node scripts/normalize-existing-chapters.mjs --niveau 3eme --matiere physique-chimie --dry-run
```

- `enrich-from-curriculum.mjs` lit les leçons de `lessons.js` (catégorie « cours », hors `isDemo`) et appelle Gemini. **Chaque appel consomme du quota** : privilégier `--id` ou `--limit`, tester un chapitre pilote avant une matière entière. Les erreurs 503 « high demand » sont temporaires (5 tentatives automatiques) ; ne pas boucler dessus.
- `normalizeChapterFormatting` (exportée) passe les MOTS EN MAJUSCULES en gras, hors LaTeX, titres (`TITLE_KEYS`), matière Anglais et sigles listés dans `KEEP_UPPERCASE`. Tout nouveau sigle (URSS, OMVS…) doit y être ajouté, sinon il serait transformé.
- `extract-chapitre.mjs` / `batch-extract.mjs` : extraction depuis des PDF officiels (voir `scripts/README.md`).

## Conventions

- Commits en français, style `feat(3eme-pc): …` / `fix(normalize): …`. Ne pas pousser sans accord explicite du propriétaire.
- Contenu pédagogique : zéro emoji, formules en LaTeX, exemples ancrés au Sénégal (Dakar, FCFA…). `Gemini.md` contient la mémoire produit du projet (mission, objectifs).

## izikit (dossier `frontend/`) : starter Next.js + Prisma + Neon

**Daraji est le projet ; izikit le complète** : il fournit à Daraji ce qui lui manque (comptes, Pass, paiement, emails, back-office) et devient son serveur (plan : `docs/superpowers/plans/2026-12-24-izikit-serveur-daraji.md`). Le code reste séparé : Daraji en vanilla JS sans build, izikit en Next.js 16 plein pile (routes API + Server Actions), Prisma 5, auth cookie/CSRF/JWT, base Postgres sur Neon. Workspace pnpm (`pnpm-workspace.yaml`) ; les commandes se lancent depuis la racine.

- **Tout le monde reste sur Daraji, administrateurs compris.** Connexion Google, erreurs de connexion, mot de passe oublié et emails ramènent vers Daraji ou parlent au nom de DaradjiSN. L'administration se fait dans la vue `#/admin` de Daraji, ouverte selon le rôle du compte (ADMIN / SUPERADMIN, renvoyé par `/api/daraji/session`) et alimentée par les routes `/api/admin/*`. **Toute connexion passe par les pages d'auth d'izikit** (`/login`, `/signup`, `/verify-email`, servies sur le domaine de Daraji par les réécritures, aux couleurs DaradjiSN) : `openAuthModal` de Daraji n'ouvre plus de fenêtre, il navigue vers `/login?next=<page actuelle>` (`authPageUrl`), et la page renvoie sur ce `next` une fois connecté (`authReturnTarget`, même validation que Google ; par défaut l'accueil de Daraji). Quand `CLIENT_APP_URL` (Daraji, `http://localhost:8090` en local) est défini, les autres pages d'izikit (tableau de bord, `/admin`) renvoient vers Daraji ; elles ne restent utilisables que si `CLIENT_APP_URL` est vide (développement d'izikit seul).
- Daraji appelle izikit via `src/lib/apiClient.js` / `src/lib/cloud.js` (cookies, `credentials: 'include'`) ; en local l'origine de Daraji doit figurer dans `ALLOWED_ORIGINS`.

- Commandes : `pnpm dev` (port 3000), `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm db:migrate:deploy`, `pnpm smoke:auth` (serveur lancé). `pnpm` est installé dans `~/.npm-global/bin`.
- Variables : `frontend/.env.local` (ignoré par git) ; modèle dans `.env.example` à la racine (celui de Daraji est `.env.daraji.example`). Prisma ne lit que `.env` : charger `frontend/.env.local` dans le shell avant les commandes `db:*`. Les URLs Neon se rafraîchissent avec `npx neon@latest env pull`.
- Routes API notables : `/api/auth/*`, `/api/cron/*` (purges, file d'emails, expiration des commandes), `/api/webhooks/bictorys` (webhook de paiement), `/api/withdrawals` (retraits), `/api/upload`, sondes `/api/health` et `/api/readyz`.
- Pas de hook husky (`prepare` retiré) : les commits Daraji ne passent pas par lint-staged. `pnpm format` ne vise que `frontend/`.
- Tests « tripwire » : `env-shape.test.ts` verrouille `.env.example` et `claude-md-shape.test.ts` ce fichier : il doit continuer à citer les surfaces cron, webhook, withdrawal et upload, et ne contenir aucun vestige d'architecture à serveur séparé (voir le test pour la liste exacte).
- Dossier au nom contenant une espace (« IZI COURS ») : les scripts `frontend/scripts/*.ts` comparent `import.meta.url` via `pathToFileURL`.
