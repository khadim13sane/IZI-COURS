# Redesign de l'administration Daraji : plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remplacer la rangée de 16 onglets de `#/admin` par la coque de la maquette (barre latérale de 8 sections, sous-onglets, mobile d'abord) et ajouter une page « Vue d'ensemble » alimentée par des chiffres réels.

**Architecture:** `src/lib/adminSections.js` décrit sections et sous-onglets (logique pure, testée par vitest depuis `frontend/`). `adminView.js` rend la coque autour des panneaux existants, qui gardent leurs clés d'onglet. Une route en lecture seule `GET /api/admin/overview` calcule la Vue d'ensemble, rendue par `src/views/adminOverview.js`.

**Tech Stack:** Daraji : JS vanilla ES modules, CSS. izikit : Next.js 16, Prisma 5, vitest (`prismaMock`).

**Spec:** `docs/superpowers/specs/2026-12-29-admin-redesign-design.md` (maquette : `daradji-admin/maquette/Main.dc.html` et `Mobile.dc.html`, non versionnées ; ne pas les copier, elles sont fictives).

## Global Constraints

- Branche `admin-redesign` (worktree `wt-redesign`, créée depuis `origin/main`). Aucun push, aucune fusion sans accord explicite du propriétaire.
- Aucune migration, aucun changement de schéma Prisma, aucune route existante modifiée.
- « Aucune donnée fictive dans le code final. Si une donnée n'existe pas en base, me le dire. »
- « Accès admin vérifié côté serveur (rôle ADMIN/SUPERADMIN) sur chaque page ET chaque route. Pas de PIN local. »
- « Conserver toutes les fonctions admin existantes » : toutes les clés d'onglet (`lessons`, `quiz`, `featured`, `classes`, `catalog`, `reports`, `students`, `passes`, `payments`, `pricing`, `promos`, `assistant`, `announcements`, `emails`, `audit`, `settings`) restent atteignables, avec leurs gestionnaires.
- « Commission de 5 % : afficher brut et net dans les revenus. » Les revenus de la Vue d'ensemble utilisent `PAID_WHERE` et `revenueFrom` de `frontend/src/lib/server/admin/payments.ts`.
- Daraji : textes en français, zéro emoji, cibles tactiles d'au moins 44 px, pas de défilement horizontal de la page à 375 px.
- `CLAUDE.md` : incrémenter `CACHE_NAME` (`sw.js`, actuellement `daraji-cache-v288` sur `main`) après toute modification d'un fichier servi, ajouter les nouveaux fichiers à `ASSETS`. Commits en français, `feat(admin): …`, terminés par `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- Contrôles à la racine avec `export PATH="$HOME/.npm-global/bin:$PATH"` : `pnpm typecheck`, `pnpm lint`, `pnpm test`, `node_modules/.bin/prettier --check frontend`. Dans un worktree, `pnpm` refuse un `node_modules` en lien symbolique : lier `node_modules` et `frontend/node_modules` vers le dépôt principal, lancer `./node_modules/.bin/vitest run <motif>` depuis `frontend/`, et retirer les liens avant de committer.
- Ne jamais committer `STATUS.md`, `frontend/AGENTS.md`, `CLAUDE.md`, `daradji-admin/`, `izisaas mobile money skills/`.

## Review Focus

1. Base vide ou période sans donnée : tout est à zéro, aucun graphique ne divise par zéro, la page reste lisible (Task 1, Task 5).
2. Cohérence des revenus : pour une même période, la Vue d'ensemble donne les mêmes brut / commission / net que l'onglet Paiements ; un paiement remboursé ou échoué n'est pas compté (Task 2).
3. Clé d'onglet inconnue ou ancienne (variable de module, ancien état) : retour à « Vue d'ensemble » au lieu d'un écran vide (Task 3).
4. Erreur réseau, 401 ou 429 sur la Vue d'ensemble : message clair dans le panneau, pas de page blanche (Task 5).
5. Mobile 375 px : barre latérale en rangée défilante, tableaux défilant dans leur cadre, sous-onglets qui passent à la ligne, aucun débordement de la page (Task 4, Task 6).

---

### Task 1: Calculs de la Vue d'ensemble (logique pure)

**Files:**
- Create: `frontend/src/lib/server/admin/overview.ts`
- Test: `frontend/src/lib/server/admin/overview.test.ts`

**Interfaces:**
- Produces:
  - `type OverviewPeriod = '7d' | '30d' | '90d' | '12m'`
  - `parsePeriod(raw: string | null): OverviewPeriod` : valeur inconnue ou nulle donne `'30d'`.
  - `periodStart(period: OverviewPeriod, now: Date): Date`
  - `buildBuckets(period: OverviewPeriod, now: Date): { key: string; label: string }[]` : 7d = 7 jours (clé `YYYY-MM-DD`, étiquette `JJ`), 30d = 30 jours, 90d = 13 semaines (clé du lundi `YYYY-MM-DD`, étiquette `JJ/MM`), 12m = 12 mois (clé `YYYY-MM`, étiquette initiale du mois en français : J F M A M J J A S O N D). Tout en UTC, du plus ancien au plus récent, dernier seau contenant `now`.
  - `bucketKey(period: OverviewPeriod, date: Date): string`
  - `fillSeries(buckets, rows: { key: string; value: number }[]): { key: string; label: string; value: number }[]` : zéro pour un seau sans ligne, ignore les lignes hors seaux, somme les clés en double.
  - `conversionRate(payers: number, students: number): number | null` : `null` si `students` vaut 0, sinon pourcentage arrondi à 0,1.

- [ ] **Step 1: Write the failing test.** Fichier `overview.test.ts` (format des tests voisins `payments.test.ts`), avec au minimum : `parsePeriod('x')` et `parsePeriod(null)` valent `'30d'`, `parsePeriod('12m')` vaut `'12m'` ; `buildBuckets('7d', new Date('2026-12-29T10:00:00Z'))` a 7 entrées, première clé `2026-12-23`, dernière `2026-12-29` ; `buildBuckets('12m', …)` a 12 entrées, dernière clé `2026-12`, première `2026-01` ; `buildBuckets('90d', …)` a 13 entrées dont toutes les clés sont des lundis ; `bucketKey('90d', new Date('2026-12-29T10:00:00Z'))` vaut `2026-12-28` (le 29 est un mardi) ; `fillSeries` : zéros, somme des doublons, lignes hors seaux ignorées ; `conversionRate(0, 0)` vaut `null`, `conversionRate(3, 20)` vaut `15`, `conversionRate(1, 3)` vaut `33.3`.
- [ ] **Step 2: Run it to verify it fails.** `cd frontend && ./node_modules/.bin/vitest run admin/overview` Expected: FAIL, module introuvable.
- [ ] **Step 3: Implement** les fonctions ci-dessus dans `overview.ts`, avec uniquement des dates en UTC (`getUTCDay`, `Date.UTC`), sans dépendance.
- [ ] **Step 4: Run it to verify it passes.** Même commande. Expected: PASS.
- [ ] **Step 5: Commit.** `git add frontend/src/lib/server/admin/overview.ts frontend/src/lib/server/admin/overview.test.ts && git commit -m "feat(admin): calculs de la Vue d'ensemble (périodes, seaux, conversion)"` (avec la ligne `Co-Authored-By`). Ajouter aussi, dans ce premier commit seulement, `docs/superpowers/specs/2026-12-29-admin-redesign-design.md` et ce plan.

### Task 2: Route `GET /api/admin/overview`

**Files:**
- Create: `frontend/src/app/api/admin/overview/route.ts`
- Test: `frontend/src/app/api/admin/overview/route.test.ts`

**Interfaces:**
- Consumes: Task 1 ; `requireAdmin('ADMIN')`, `enforceAdminRateLimit`, `makeRequestContext`, `withRequestContext`, `prisma` (voir `app/api/admin/payments/route.ts` pour la forme) ; `PAID_WHERE`, `revenueFrom` (`lib/server/admin/payments.ts`).
- Produces: réponse JSON de `GET /api/admin/overview?period=7d|30d|90d|12m` :
  ```ts
  {
    period: OverviewPeriod;
    kpis: {
      students: number;           // User où role = 'USER'
      activePasses: number;       // abonnés distincts : status ACTIVE et currentPeriodEnd > maintenant
      signups: number;            // élèves créés dans la période
      revenue: { gross: number; commission: number; net: number }; // PAID_WHERE dans la période
      conversionPercent: number | null; // payeurs distincts (PAID_WHERE, toutes périodes) / students
      questionsToday: number;     // somme AiUsageDaily.messageCount du jour (UTC)
      openReports: number;        // ContentReport status NEW
    };
    revenueSeries: { key: string; label: string; value: number }[];
    signupSeries: { key: string; label: string; value: number }[];
    byClass: { classId: string; count: number }[];        // StudentProfile.groupBy classId
    terminaleBySeries: { series: string; count: number }[]; // classId 'terminale', groupBy seriesLabel
    recentPayments: { id: string; who: string; amountFcfa: number; provider: string; createdAt: string }[]; // 5 derniers PAID_WHERE
    recentSignups: { id: string; who: string; classId: string | null; createdAt: string }[];              // 5 derniers élèves
    recentReports: { id: string; targetLabel: string; kind: string; status: string; createdAt: string }[]; // 5 derniers non corrigés
  }
  ```
  `who` = nom affiché (`name`, sinon prénom + nom, sinon email). Les séries viennent de `$queryRaw` avec `date_trunc` (jour, semaine, mois selon la période) sur `Subscription` (PAID_WHERE, `createdAt`) et `User` ; aucune référence du prestataire (`externalRef`, `checkoutSessionId`) n'est renvoyée.

- [ ] **Step 1: Write the failing tests** (`prismaMock`, mêmes mocks de `requireAdmin` et du rate limit que `payments/route.test.ts`) :
  - sans rôle admin : 403 et aucune requête Prisma ;
  - réponse nominale : `kpis.revenue` égal à `revenueFrom(22000)` quand l'agrégat vaut 22 000 ; `period` vaut `30d` par défaut et `7d` si `?period=7d` ; `revenueSeries` a 30 entrées pour `30d` et 12 pour `12m` ;
  - base vide (tous les comptages à 0, listes vides, `$queryRaw` renvoie `[]`) : 200, `conversionPercent` vaut `null`, toutes les séries à zéro, aucune exception (Review Focus 1) ;
  - le paiement est lu avec `PAID_WHERE` : vérifier que `subscription.aggregate` est appelé avec un `where` contenant `PAID_WHERE` (Review Focus 2) ;
  - la réponse sérialisée ne contient ni `externalRef`, ni `checkoutSessionId`, ni `passwordHash`.
- [ ] **Step 2: Run to verify it fails.** `cd frontend && ./node_modules/.bin/vitest run admin/overview/route` Expected: FAIL, module introuvable.
- [ ] **Step 3: Implement `export async function GET(req: NextRequest): Promise<NextResponse>`** dans `route.ts`, sur le modèle de `payments/route.ts` (`runtime = 'nodejs'`, `import 'server-only'`, en-tête `x-request-id`), avec `Promise.all` pour les requêtes.
- [ ] **Step 4: Run to verify it passes**, puis `pnpm typecheck && pnpm lint` à la racine. Expected: tout vert.
- [ ] **Step 5: Commit.** `feat(admin): route de la Vue d'ensemble (chiffres, séries, répartitions)`.

### Task 3: Sections et sous-onglets

**Files:**
- Create: `src/lib/adminSections.js`
- Test: `frontend/src/lib/admin-sections.test.ts` (charge le module par `pathToFileURL`, comme `catalog-stats.test.ts`)

**Interfaces:**
- Produces (exports de `adminSections.js`) :
  - `ADMIN_SECTIONS: { id: string; label: string; subtitle: string; tabs: { tab: string; label: string }[] }[]` : les 8 sections de la décision du spec, dans cet ordre (`overview`, `students`, `pricing`, `payments`, `content`, `assistant`, `announcements`, `settings`), avec les libellés de la maquette (« Vue d'ensemble », « Élèves & Comptes », « Abonnements & Tarifs », « Paiements & Revenus », « Contenu & Signalements », « Assistant Daradji », « Annonces & Emails », « Paramètres & Audit »), leurs sous-titres, et les sous-onglets du spec (libellés : Élèves, Pass, Formules, Codes promo, Paiements, Catalogue, Signalements, Leçons & Documents, Quiz, À la une, Classes & Matières, Assistant, Annonces, Emails, Paramètres, Journal d'audit). Les sections à un seul sous-onglet n'affichent pas de rangée de sous-onglets.
  - `sectionOfTab(tab: string): string` : id de section, `'overview'` si la clé est inconnue.
  - `normalizeTab(tab: string): string` : la clé si connue, sinon `'overview'`.
  - `defaultTabOf(sectionId: string): string` : premier sous-onglet, `'overview'` si la section est inconnue.

- [ ] **Step 1: Write the failing test** : 8 sections dans l'ordre ; chacune des 16 clés existantes plus `overview` apparaît exactement une fois dans `tabs` ; `sectionOfTab('promos')` vaut `'pricing'`, `sectionOfTab('classes')` vaut `'content'`, `sectionOfTab('inconnu')` vaut `'overview'` ; `normalizeTab('zzz')` vaut `'overview'` et `normalizeTab('audit')` vaut `'audit'` ; `defaultTabOf('content')` vaut `'catalog'`, `defaultTabOf('settings')` vaut `'settings'`.
- [ ] **Step 2: Run to verify it fails.** `cd frontend && ./node_modules/.bin/vitest run admin-sections` Expected: FAIL.
- [ ] **Step 3: Implement `adminSections.js`** (données statiques et trois fonctions, aucune dépendance au DOM).
- [ ] **Step 4: Run to verify it passes.**
- [ ] **Step 5: Commit.** `feat(admin): description des 8 sections et de leurs sous-onglets`.

### Task 4: Coque (barre latérale, sous-onglets, style)

**Files:**
- Create: `styles/admin.css`
- Modify: `index.html` (lien vers `./styles/admin.css` après `dashboard.css`), `src/views/adminView.js`, `src/lib/cloud.js`, `sw.js`

**Interfaces:**
- Consumes: Task 3 (`ADMIN_SECTIONS`, `sectionOfTab`, `normalizeTab`, `defaultTabOf`).
- Produces : classes CSS préfixées `adm-` (`adm-shell`, `adm-nav`, `adm-nav-btn`, `adm-main`, `adm-head`, `adm-subtabs`, `adm-subtab`, `adm-card`, `adm-kpi`, `adm-table-wrap`) ; attributs `data-admin-section="<id>"` sur les boutons de la barre ; les sous-onglets gardent `data-admin-tab="<clé>"` afin que le gestionnaire existant continue de fonctionner ; `fetchAdminOverview(period)` dans `cloud.js`.

- [ ] **Step 1: Write the failing test.** Ajouter à `admin-sections.test.ts` un test qui lit le texte de `src/views/adminView.js` et vérifie : (a) il contient `data-admin-section` et importe `adminSections.js` (échoue tant que la coque n'existe pas) ; (b) chacune des 16 clés d'onglet existantes est encore citée dans `ADMIN_SECTIONS` ET dans `adminView.js` (condition de panneau, `REMOTE_TABS` ou `data-admin-tab`), garde-fou « conserver toutes les fonctions ».
- [ ] **Step 2: `fetchAdminOverview(period)`** dans `cloud.js` : `adminResult(await apiFetch('/api/admin/overview?period=' + encodeURIComponent(period)))`, sur le modèle de `fetchAdminPayments`.
- [ ] **Step 3: Restructurer `renderAdminView`** : `activeAdminTab` démarre à `'overview'` et passe par `normalizeTab` au rendu ; remplacer la rangée `.tabs` par `<div class="adm-shell">` contenant la barre `<nav class="adm-nav" aria-label="Sections d'administration">` (un `<button type="button" class="adm-nav-btn" data-admin-section aria-current>` par section) et `<div class="adm-main">` avec l'en-tête (fil « Administration / <section> », titre `h1`, sous-titre), la rangée de sous-onglets si la section en a plusieurs, la barre « Base en ligne » conservée, puis le contenu existant. Conserver tels quels les boutons « Tout débloquer » et « Réinitialiser l'aperçu » dans l'en-tête, la barre `#admin-cloud-stats-bar` et tous les gabarits de panneaux locaux (`lessons`, `quiz`, `featured`, `classes`). Dans `bindAdminView`, ajouter un gestionnaire de `[data-admin-section]` qui fait `activeAdminTab = defaultTabOf(id)` puis `rerender()`.
- [ ] **Step 4: Écrire `styles/admin.css`** d'après la maquette (indigo `#1E1B4B`, texte secondaire `#585B7E`, bordures `#E3E1EF` / `#E8E7F2`, cartes blanches à rayon 18 px, bouton actif plein indigo, focus visible ambre), en réutilisant les variables de `styles/tokens.css` quand elles correspondent. Mobile d'abord : sous 760 px, `adm-nav` devient une rangée à défilement horizontal, `adm-subtabs` passe à la ligne, `adm-table-wrap` défile horizontalement dans son cadre. Prendre en compte le mode sombre existant (variables de thème de `tokens.css`) : ne pas coder de couleurs claires en dur sans variante sombre.
- [ ] **Step 5: `sw.js`** : `CACHE_NAME` passe à `daraji-cache-v289`, ajouter `./styles/admin.css` et `./src/lib/adminSections.js` à `ASSETS` (vérifier la forme des chemins voisins).
- [ ] **Step 6: Vérifier.** Depuis la racine : `pnpm typecheck && pnpm lint && pnpm test`, puis un contrôle manuel (procédure de test locale du propriétaire : Postgres de test, izikit sur :3000, Daraji sur :8090, compte `admin@example.com`) : chaque section et chaque sous-onglet s'ouvre, les panneaux se comportent comme avant (Pass, Paiements, Tarifs, Codes promo, Audit, Paramètres). Noter ce qui n'a pas pu être vérifié.
- [ ] **Step 7: Commit.** `feat(admin): coque à barre latérale de 8 sections avec sous-onglets`.

### Task 5: Page « Vue d'ensemble »

**Files:**
- Create: `src/views/adminOverview.js`
- Test: `frontend/src/lib/admin-overview.test.ts`
- Modify: `src/views/adminView.js` (ajouter `'overview'` à `REMOTE_TABS`, branche `overview` dans `loadRemotePanel`, sélecteur de période lié), `src/lib/cloud.js` (déjà fait en Task 4), `sw.js` (ajouter `./src/views/adminOverview.js` à `ASSETS`, version suivante)

**Interfaces:**
- Consumes: Task 2 (forme exacte de la réponse), Task 4 (`adm-card`, `adm-kpi`, `fetchAdminOverview`).
- Produces: `renderOverviewPanel(data: OverviewResponse, period: string): string` (HTML) exporté par `adminOverview.js`.

- [ ] **Step 1: Write the failing test** (`admin-overview.test.ts`, import dynamique comme les autres) : avec une réponse type, le HTML contient les valeurs des KPI, un `role="img"` avec `aria-label` pour chaque graphique, les libellés « Revenus bruts », « Commission (5 %) », « Net » ; avec `conversionPercent: null` le HTML affiche « — » (pas « null » ni « NaN ») ; avec toutes les séries à zéro, aucune hauteur de barre `NaN` ni `Infinity` (Review Focus 1) ; un `who` contenant `<script>` ressort échappé ; aucune mention de « Actifs 7 j » ni de « Wave ».
- [ ] **Step 2: Run to verify it fails.** `cd frontend && ./node_modules/.bin/vitest run admin-overview` Expected: FAIL.
- [ ] **Step 3: Implement `renderOverviewPanel`** : rangée de KPI (élèves inscrits, Pass actifs, inscriptions de la période, revenus nets avec brut et commission en dessous, conversion, questions à l'assistant aujourd'hui, signalements ouverts), sélecteur de période (`<select id="admin-overview-period">`, 7 j / 30 j / 90 j / 12 mois), deux graphiques en barres CSS (revenus, inscriptions) accessibles (`role="img"`, alternative texte, hauteur minimale de 4 px, maximum 0 géré), deux répartitions (par classe, Terminale par série), trois listes (derniers paiements, dernières inscriptions, derniers signalements), avec « Aucune donnée sur cette période. » quand une liste est vide. Échapper tout texte venu des données.
- [ ] **Step 4: Brancher dans `adminView.js`** : `loadRemotePanel` charge `fetchAdminOverview(adminOverviewPeriod)` et affiche `renderOverviewPanel` ou, en cas d'échec, `adminErrorMessage(res)` (Review Focus 4) ; le changement du sélecteur relance le chargement ; la période est conservée dans une variable de module.
- [ ] **Step 5: Run to verify it passes**, puis `pnpm typecheck && pnpm lint && pnpm test` et `node_modules/.bin/prettier --check frontend` à la racine. Contrôle manuel : base de test vide (page lisible, zéros), puis base avec élèves et paiements ; comparer les revenus de la période avec l'onglet Paiements (mêmes brut, commission, net).
- [ ] **Step 6: Commit.** `feat(admin): page Vue d'ensemble (chiffres réels, graphiques, répartitions)`.

### Task 6: Fiche élève en tiroir et passe mobile

**Files:**
- Modify: `src/views/adminView.js` (conteneur de `renderStudentFiche`), `styles/admin.css`, `sw.js`

**Interfaces:**
- Consumes: `renderStudentFiche(data)` existant (ne pas changer son contenu ni ses boutons d'action) ; Task 4 (`adm-` classes).

- [ ] **Step 1: Lire** `renderStudentFiche` et le code qui l'ouvre (recherche `renderStudentFiche`, `admin-student`) pour savoir où la fiche s'affiche aujourd'hui.
- [ ] **Step 2: L'afficher dans un tiroir** : conteneur `<aside role="dialog" aria-modal="true" aria-label="Fiche élève" class="adm-drawer">` fixé à droite (largeur `min(460px,100%)`), fond assombri, bouton « Fermer » d'au moins 44 px, fermeture aussi par Échap et par clic sur le fond, focus rendu au bouton d'origine. Aucune action de la fiche ne change.
- [ ] **Step 3: Passe mobile** sur chaque section à 375 px : pas de défilement horizontal de la page, boutons et champs d'au moins 44 px, texte d'au moins 14 px, tableaux défilant dans leur cadre. Corriger dans `admin.css` uniquement les débordements trouvés.
- [ ] **Step 4: `sw.js`** version suivante. Vérifier : `pnpm typecheck && pnpm lint && pnpm test`. Contrôle manuel à 375 px et 1440 px, mode clair et sombre ; noter ce qui n'a pas pu être vérifié.
- [ ] **Step 5: Commit.** `feat(admin): fiche élève en tiroir et passe mobile de l'administration`.

## Après le dernier lot

S'arrêter pour que le propriétaire teste en local (procédure habituelle), sans pousser. Rapporter : ce qui est vérifié (commandes et résultats), ce qui ne l'est pas, et les chiffres de la maquette non affichés faute de donnée en base : « Actifs 7 j / 30 j » (aucune date de dernière activité), répartition Wave / Orange Money (aucune colonne), « Passerelles » (aucune fonction existante).
