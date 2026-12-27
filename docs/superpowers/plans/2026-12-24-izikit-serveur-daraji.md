# izikit devient le serveur de Daraji — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Daraji (PWA vanilla JS, `localhost:8090`) n'utilise plus Supabase ni ses fonctions `api/*.js` : comptes, progrès, Pass, paiement Moneroo, assistant IA, espace prof et « À la une » passent tous par izikit (`frontend/`, Next.js + Prisma + Neon).

**Architecture:** izikit expose des routes `/api/daraji/*` (plus `/api/webhooks/moneroo`) et réutilise son auth existante (cookies `app-access` / refresh, CSRF `app-csrf`, Google OAuth). En production, le projet Vercel de Daraji réécrit `/api/*` (et les pages d'auth d'izikit) vers le déploiement izikit : le navigateur reste sur la même origine, donc pas de CORS ni de domaine de cookie. En local, Daraji (`8090`) appelle `http://localhost:3000` avec `credentials: 'include'` ; izikit répond avec des en-têtes CORS pour les origines de `ALLOWED_ORIGINS` (les cookies `localhost` sont partagés entre ports). Côté Daraji, `src/lib/supabase.js` est remplacé par `src/lib/cloud.js` qui garde les mêmes fonctions publiques, pour que les vues changent à peine.

**Tech Stack:** Next.js 16, Prisma 5.22 (adaptateur Neon), Vitest, Upstash Redis ; Daraji en ES modules sans build.

**Spec:** ce document, section « Décisions » (validées avec le propriétaire le 2026-12-24).

## Décisions

- izikit est l'unique serveur de Daraji. Supabase est retiré à la fin (phase 6).
- **Daraji est le projet ; izikit le complète** (décision du propriétaire, 2026-12-24). L'élève ne doit jamais atterrir sur une page d'izikit : connexion, erreurs, mot de passe oublié et emails ramènent ou parlent de DaradjiSN. Les pages d'izikit (tableau de bord, back-office) sont réservées aux administrateurs.
- **Pas de transfert** des données Supabase : on repart à zéro. Les progrès locaux (localStorage) de chaque élève remontent vers Neon à sa première connexion, via la synchro existante.
- Paiement : **Moneroo** (porté depuis `api/payment-checkout.js` et `api/payment-webhook.js`). Bictorys reste dans izikit mais n'est pas utilisé par Daraji. Wave / Orange Money directs ne sont pas portés.
- Formules du Pass = celles de Daraji, elles remplacent FREE / PRO / BUSINESS d'izikit : `MONTHLY` 2000 FCFA / 30 j, `QUARTERLY` 5000 FCFA / 90 j, `ANNUAL` 15000 FCFA / 365 j.
- **Assistant IA réservé au Pass Daraji** (décision du propriétaire, 2026-12-27, remplace les quotas gratuits 20 / 5 par jour) : Pass actif → illimité ; administrateurs (ADMIN / SUPERADMIN) acceptés comme dans la vue Daraji ; invité → 401, compte sans Pass → 403 `PASS_REQUIRED`.
- Seul le webhook active un Pass, jamais le retour navigateur (règle existante de Daraji).
- **L'administration se fait aussi dans Daraji** (décision du propriétaire, 2026-12-24, remplace « le back-office reste sur izikit ») : la vue `#/admin` de Daraji s'ouvre selon le rôle du compte (ADMIN / SUPERADMIN, vérifié par le serveur) et non plus avec un code PIN ; elle reçoit les écrans d'izikit qui lui manquent. Réalisé en phase 2 bis, après la phase 2.

## Global Constraints

- Daraji : pas de bundler, pas de build, pas de TypeScript ; ES modules natifs. **Incrémenter `CACHE_NAME` dans `sw.js`** (actuellement `daraji-cache-v211`) à chaque tâche qui modifie un fichier servi, et tenir `ASSETS` à jour.
- Daraji n'a pas de tests automatisés : ses tâches se vérifient à la main, serveurs lancés (`pnpm dev` sur 3000, `python3 -m http.server 8090` à la racine).
- izikit : chaque route a son `route.test.ts` à côté (modèle : `frontend/src/app/api/admin/users/route.test.ts`, Prisma mocké). `pnpm typecheck && pnpm lint && pnpm test` verts avant chaque commit.
- Écritures (POST / PUT / PATCH / DELETE) : `verifyCsrf(req)` en premier, comme les routes existantes. Lectures publiques : aucune auth. Routes élève : `requireAuth(req.headers.get('authorization'))`. Routes admin : `requireAdmin('ADMIN')`.
- Migrations Prisma : `pnpm db:migrate:deploy` passe par le port 5432 (DIRECT_URL) ; à lancer depuis un réseau qui ne le bloque pas.
- Commits en français (`feat(daraji-api): …`, `feat(daraji): …`), un par tâche. **Ne pas pousser sans accord explicite du propriétaire.**
- Aucun secret dans le dépôt ; nouvelles variables documentées dans `.env.example` (le test `env-shape.test.ts` verrouille ce fichier : le mettre à jour dans la même tâche).
- Textes visibles par l'élève en français, sans emoji.

## Review Focus

1. **Session expirée en pleine utilisation** : le jeton d'accès expire pendant qu'un élève travaille → `apiFetch` appelle `POST /api/auth/refresh` une fois puis rejoue la requête ; si le refresh échoue, l'élève repasse invité sans perdre ses progrès locaux (vérification manuelle, tâche 3).
2. **izikit injoignable ou hors ligne** : chaque fonction de `cloud.js` renvoie la même valeur de repli qu'aujourd'hui (`null`, `{ ok: false, offline: true }`…) et ne lève jamais d'exception ; l'app reste utilisable en invité (vérification manuelle, tâches 3 et 7).
3. **Webhook Moneroo rejoué ou montant falsifié** : un second appel pour une souscription déjà `ACTIVE` ne prolonge pas le Pass ; un montant ou une devise différents passent la souscription en `FAILED` (tests, tâche 13).
4. **Pass expiré mais encore `ACTIVE` en base** : `GET /api/daraji/session` renvoie `pass: null` dès que `currentPeriodEnd` est passé (test, tâche 2).
5. **Redirection Google vers un domaine étranger** : un `next` dont l'origine n'est ni `APP_URL` ni dans `ALLOWED_ORIGINS` est ignoré ; une origine autorisée garde son `#/hash` (tests, tâche 1).

---

## Phase 1 — Brancher Daraji sur l'auth d'izikit

### Task 1: CORS local et retour OAuth vers Daraji

**Files:**
- Create: `frontend/src/proxy.ts` (le « middleware » de Next 16, limité à `/api/:path*`)
- Create: `frontend/src/lib/server/cors.ts`, `frontend/src/lib/server/cors.test.ts`
- Modify: `frontend/src/lib/server/oauth/error-redirect.ts` (+ son test), `frontend/src/app/api/auth/oauth/google/start/route.ts`, `frontend/src/app/api/auth/oauth/google/callback/route.ts`
- Modify: `.env.example` (commentaire de `ALLOWED_ORIGINS`), `frontend/.env.local` (`ALLOWED_ORIGINS="http://localhost:8090,http://localhost:8080,http://localhost:8765"`)

**Interfaces:**
- Produces: `allowedOrigins(): string[]` (lit `ALLOWED_ORIGINS`, séparateur virgule, sans espaces ni slash final) ; `corsHeaders(origin: string | null): Record<string, string>` (vide si l'origine n'est pas autorisée) ; `isAllowedNext(next: string | null | undefined, appUrl: string, extraOrigins: string[]): string | null`.

- [ ] **Step 1: Tests `cors.test.ts`** — `corsHeaders('http://localhost:8090')` avec `ALLOWED_ORIGINS` contenant cette origine renvoie `Access-Control-Allow-Origin: http://localhost:8090`, `Access-Control-Allow-Credentials: true`, `Access-Control-Allow-Headers: Content-Type, Authorization, x-csrf-token`, `Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS`, `Vary: Origin` ; `corsHeaders('https://evil.com')` et `corsHeaders(null)` renvoient `{}`.
- [ ] **Step 2: Tests `isAllowedNext`** dans `error-redirect.test.ts` — `isAllowedNext('http://localhost:8090/#/compte', 'http://localhost:3000', ['http://localhost:8090'])` → `'http://localhost:8090/#/compte'` ; `isAllowedNext('/#/compte', 'https://daradjisn.com', [])` → `'https://daradjisn.com/#/compte'` ; `isAllowedNext('https://evil.com/', appUrl, ['http://localhost:8090'])` → `null` ; `isAllowedNext('//evil.com', …)` → `null`. Les tests existants de `isSameOriginNext` restent verts.
- [ ] **Step 3: Lancer** `pnpm --filter frontend exec vitest run src/lib/server/cors.test.ts src/lib/server/oauth` → FAIL (fonctions absentes).
- [ ] **Step 4: Implémenter** `cors.ts`, `isAllowedNext` (accepte un chemin relatif comme `isSameOriginNext`, ou une URL absolue dont l'origine est dans `extraOrigins` ; conserve `hash`), puis `proxy.ts` : sur `OPTIONS` avec origine autorisée → `204` + en-têtes ; sinon ajoute les en-têtes à la réponse. `/start` stocke `next` brut validé par `isAllowedNext` ; `/callback` redirige vers la valeur validée (garder le hash), sinon vers `appUrl`.
- [ ] **Step 5: Lancer** les tests ciblés puis `pnpm typecheck && pnpm lint && pnpm test` → PASS.
- [ ] **Step 6: Vérifier à la main** : `curl -si -X OPTIONS localhost:3000/api/auth/me -H 'Origin: http://localhost:8090' -H 'Access-Control-Request-Method: GET'` → `204` avec `Access-Control-Allow-Origin: http://localhost:8090`.
- [ ] **Step 7: Commit** `feat(daraji-api): CORS local et retour OAuth vers les origines autorisées`

### Task 2: Route de session Daraji

**Files:**
- Create: `frontend/src/app/api/daraji/session/route.ts`, `route.test.ts`

**Interfaces:**
- Consumes: `optionalAuth`, `prisma`.
- Produces: `GET /api/daraji/session` → `200 { user: { id, email, firstName, lastName, role } | null, pass: { plan, status, expiresAt } | null, features: { aiEnabled: boolean, paymentsEnabled: boolean } }`. `pass` = la souscription `ACTIVE` dont `currentPeriodEnd > now`, la plus lointaine. `aiEnabled` = `GEMINI_API_KEY` ou `OPENAI_API_KEY` présent ; `paymentsEnabled` = `MONEROO_SECRET_KEY` présent. Remplace `api/config.js`.

- [ ] **Step 1: Tests** — invité → `{ user: null, pass: null }` ; connecté sans souscription → `pass: null` ; souscription `ACTIVE` avec `currentPeriodEnd` dans le passé → `pass: null` ; souscription active future → `pass.plan === 'MONTHLY'` ; `features.aiEnabled` suit `GEMINI_API_KEY`.
- [ ] **Step 2: Lancer** → FAIL.
- [ ] **Step 3: Implémenter** la route (`Cache-Control: no-store`).
- [ ] **Step 4: Lancer** les tests → PASS.
- [ ] **Step 5: Commit** `feat(daraji-api): route de session (utilisateur, Pass, options)`

### Task 3: Client Daraji : connexion, inscription, déconnexion

**Files:**
- Create: `src/lib/apiClient.js`, `src/lib/cloud.js`
- Modify: `src/components/authModal.js`, `src/components/header.js`, `src/components/landing/LandingHeader.js`, `src/views/accountView.js`, `src/app.js`, `src/lib/passAccess.js`, `sw.js`
- `src/lib/supabase.js` reste en place jusqu'à la phase 6 (les fonctions non encore portées y sont toujours appelées).

**Interfaces:**
- Produces (`apiClient.js`) : `API_BASE: string` (`'http://localhost:3000'` quand `location.hostname` vaut `localhost` / `127.0.0.1` et que le port n'est pas `3000`, sinon `''`) ; `apiFetch(path: string, { method = 'GET', body } = {}): Promise<{ ok: boolean, status: number, data: any }>` — `credentials: 'include'`, JSON, en-tête `x-csrf-token` lu dans le cookie `app-csrf` pour les écritures, sur `401` un seul `POST /api/auth/refresh` puis nouvel essai, `{ ok: false, status: 0, data: null }` si réseau absent (jamais d'exception).
- Produces (`cloud.js`, mêmes signatures que `supabase.js`) : `initCloud()`, `onCloudAuthChange(cb)`, `isCloudConfigured()`, `getCurrentUser()` (objet `{ id, email, firstName, lastName, role }` ou `null`), `getCachedActivePass()`, `isCloudPassActive()`, `signInWithGoogle()`, `signUpWithEmail(email, password, firstName)` → `{ ok, needsVerification?: true, error? }`, `verifyEmail(email, code)`, `signInWithEmail(email, password)` → `{ ok, error?, code? }` (`code: 'EMAIL_NOT_VERIFIED'` relayé), `signOutCloud()`, `refreshActiveSubscription()`. `initCloud` appelle `GET /api/daraji/session` et remplit l'utilisateur, le Pass et les options.
- `getAccessToken()` est conservé et renvoie `''` (l'auth passe par cookie).

- [ ] **Step 1: Écrire `apiClient.js` et la partie auth de `cloud.js`.** `signInWithGoogle` fait `location.href = \`${API_BASE}/api/auth/oauth/google/start?next=${encodeURIComponent(location.href)}\``. Inscription → `POST /api/auth/signup` `{ email, password, firstName }` puis `needsVerification: true`.
- [ ] **Step 2: Modifier `authModal.js`** : après inscription, afficher une étape « Code reçu par email » (8 caractères) qui appelle `verifyEmail` puis connecte ; sur `EMAIL_NOT_VERIFIED` à la connexion, proposer la même étape et le renvoi du code (`POST /api/auth/resend-verification`). Lien « Mot de passe oublié » vers `${API_BASE || ''}/forgot-password`.
- [ ] **Step 3: Remplacer les imports d'auth** dans `header.js`, `LandingHeader.js`, `accountView.js`, `app.js`, `passAccess.js` (`initSupabase` → `initCloud`, `onSupabaseAuthChange` → `onCloudAuthChange`). Incrémenter `CACHE_NAME`, ajouter `./src/lib/apiClient.js` et `./src/lib/cloud.js` à `ASSETS`.
- [ ] **Step 4: Vérifier à la main** sur `http://localhost:8090` :
  - « Continuer avec Google » → retour sur la même page Daraji, connecté, l'en-tête affiche le compte ;
  - inscription par email → code reçu (déclencher `/api/cron/outbox-drain` puis `/api/cron/email-queue-drain` avec `Authorization: Bearer $CRON_SECRET`) → compte vérifié et connecté ;
  - déconnexion → invité ; progrès locaux intacts ;
  - izikit arrêté → l'app s'ouvre en invité sans erreur dans la console autre que réseau ;
  - jeton d'accès supprimé dans les cookies du navigateur (garder le refresh) → l'action suivante réussit grâce au refresh.
- [ ] **Step 5: Commit** `feat(daraji): connexion, inscription et session via izikit`

## Phase 1 bis — L'élève reste sur Daraji (tâches 18 à 22, avant la phase 2)

Ajoutée le 2026-12-24 après le test de l'étape 1 : un double retour Google a laissé le propriétaire sur la page d'erreur puis sur le tableau de bord d'izikit. Numérotées 18 à 22 pour ne pas décaler les tâches suivantes ; elles s'exécutent avant la tâche 4.

### Task 18: Emails d'izikit en français, au nom de DaradjiSN

**Files:**
- Modify: `frontend/src/lib/server/auth/email-templates.ts`
- Test: `frontend/src/lib/server/auth/email-templates.test.ts`

- [ ] **Step 1: Mettre à jour les tests** : sujets `'Ton code de vérification DaradjiSN'` et `'Réinitialise ton mot de passe DaradjiSN'` ; le texte contient le code, `DaradjiSN`, et la durée en français (`/dans 1[45] minutes/`, `'dans 2 heures'`, `'bientôt'`) ; aucun mot anglais `expires`.
- [ ] **Step 2: Lancer les tests** — Expected : FAIL (sujets anglais).
- [ ] **Step 3: Traduire `verificationEmail`, `resetPasswordEmail` et `ttlWording`** (tutoiement, sans emoji ; HTML échappé comme aujourd'hui).
- [ ] **Step 4: Lancer les tests** — Expected : PASS.
- [ ] **Step 5: Commit** `feat(daraji-api): emails de code en français au nom de DaradjiSN`

### Task 19: Erreurs de connexion Google renvoyées vers Daraji

**Files:**
- Modify: `frontend/src/lib/server/oauth/error-redirect.ts`, `frontend/src/app/api/auth/oauth/google/callback/route.ts`, `src/app.js`, `sw.js`
- Test: `frontend/src/lib/server/oauth/error-redirect.test.ts`, `frontend/src/app/api/auth/oauth/google/callback/route.test.ts`

**Interfaces:**
- Produces : `clientErrorTarget(next: string | undefined, appUrl: string, extraOrigins: string[], code: OAuthErrorCode): string | null` — si `next` est valide (`isAllowedNext`) et d'une origine différente d'`appUrl`, renvoie `<origine>/#/compte?authError=<code>` ; sinon `null` (page d'erreur d'izikit inchangée).

- [ ] **Step 1: Tests** : `clientErrorTarget('http://localhost:8090/#/td', 'http://localhost:3000', ['http://localhost:8090'], 'OAUTH_GENERIC')` → `'http://localhost:8090/#/compte?authError=OAUTH_GENERIC'` ; `next` sur `APP_URL`, absent ou étranger → `null`. Callback : sans cookie de state mais avec `app-oauth-next` Daraji → 302 vers `…8090/#/compte?authError=OAUTH_STATE_MISMATCH` ; `GOOGLE_EMAIL_NOT_VERIFIED` idem.
- [ ] **Step 2: Lancer** — Expected : FAIL (fonction absente).
- [ ] **Step 3: Implémenter** ; dans le callback, chaque `redirectToAuthError` passe d'abord par `clientErrorTarget(nextCookie, …)`.
- [ ] **Step 4: Lancer** — Expected : PASS.
- [ ] **Step 5: Daraji** : au démarrage, `app.js` lit `authError` dans les paramètres du hash, affiche un message français (`GOOGLE_EMAIL_NOT_VERIFIED` → « Ton adresse Google n'est pas vérifiée. » ; `OAUTH_PROVIDER_DISABLED` → « Connexion Google indisponible pour le moment. » ; autres → « La connexion Google n'a pas abouti. Réessaie. »), ouvre la fenêtre de connexion et retire le paramètre du hash. Cache `sw.js` incrémenté.
- [ ] **Step 6: Commit** `feat(daraji): erreurs de connexion Google affichées dans Daraji`

### Task 20: Les élèves ne restent pas sur les pages d'izikit

**Files:**
- Create: `frontend/src/lib/client-app.ts`
- Modify: `frontend/src/app/(app)/layout.tsx`, `frontend/src/components/AppShell.tsx`, `frontend/src/app/api/auth/oauth/google/callback/route.ts`, `.env.example`, `frontend/.env.local` (ligne ajoutée)
- Test: `frontend/src/lib/client-app.test.ts`, `frontend/src/app/api/auth/oauth/google/callback/route.test.ts`

**Interfaces:**
- Produces : `CLIENT_APP_URL` (URL de Daraji ; local `http://localhost:8090`, vide = comportement actuel) ; `studentRedirectTarget(role: string | undefined, clientAppUrl: string | undefined): string | null` — `null` pour `ADMIN` / `SUPERADMIN` ou sans `CLIENT_APP_URL`, sinon l'URL de Daraji.

- [ ] **Step 1: Tests** : `studentRedirectTarget('USER', 'http://localhost:8090')` → `'http://localhost:8090/'` ; `ADMIN`, `SUPERADMIN`, URL vide → `null`. Callback sans cookie `next` et avec `CLIENT_APP_URL` → 302 vers Daraji au lieu de `/`.
- [ ] **Step 2: Lancer** — Expected : FAIL.
- [ ] **Step 3: Implémenter** ; `(app)/layout.tsx` passe `process.env.CLIENT_APP_URL` à `AppShell`, qui fait `window.location.replace(target)` dès que `/api/auth/me` donne un rôle non admin. Documenter `CLIENT_APP_URL` dans `.env.example`.
- [ ] **Step 4: Lancer** `pnpm typecheck && pnpm lint && pnpm test` — Expected : vert.
- [ ] **Step 5: Vérifier à la main** : connecté en élève, `http://localhost:3000/dashboard` → Daraji.
- [ ] **Step 6: Commit** `feat(daraji-api): renvoyer les élèves vers Daraji depuis les pages d'izikit`

### Task 21: Mot de passe oublié dans Daraji

**Files:**
- Modify: `src/lib/cloud.js`, `src/components/authModal.js`, `sw.js`

**Interfaces:**
- Produces (`cloud.js`) : `requestPasswordReset(email)` → `POST /api/auth/forgot-password` → `{ ok }` ; `resetPassword(email, code, newPassword)` → `POST /api/auth/reset-password` puis `signInWithEmail(email, newPassword)` → `{ ok, error?, code? }`. Erreurs ajoutées : `VERIFICATION_CODE_EXPIRED`, `TOO_MANY_FORGOT_ATTEMPTS`, `TOO_MANY_RESET_ATTEMPTS`.

- [ ] **Step 1: `cloud.js`** : les deux fonctions et les messages.
- [ ] **Step 2: `authModal.js`** : le lien « Mot de passe oublié ? » ouvre l'étape « email » puis l'étape « code reçu + nouveau mot de passe (10 caractères minimum) » ; succès → connecté, fenêtre fermée. Plus aucun lien vers une page d'izikit. Cache `sw.js` incrémenté.
- [ ] **Step 3: Vérifier à la main** : demande de code, envoi via les crons, nouveau mot de passe, connexion.
- [ ] **Step 4: Commit** `feat(daraji): mot de passe oublié sans quitter Daraji`

### Task 22: CLAUDE.md : izikit complète Daraji

**Files:** Modify: `CLAUDE.md` (section izikit : « complément de Daraji, qui fournit ce qui manque à Daraji ; l'élève reste sur Daraji ; pages izikit réservées aux admins ; `CLIENT_APP_URL` »).

- [ ] **Step 1: Modifier**, puis `pnpm test` (le test `claude-md-shape.test.ts` doit rester vert).
- [ ] **Step 2: Commit** `docs(claude): izikit est le complément de Daraji`

## Phase 2 — Progrès de l'élève

### Task 4: Modèles Prisma Daraji

**Files:**
- Modify: `frontend/prisma/schema.prisma`
- Create: `frontend/prisma/migrations/6_daraji_core/migration.sql`

**Interfaces:**
- Produces (relations `onDelete: Cascade` vers `User` sauf mention) :
  - `StudentProfile` : `userId` (PK), `school`, `classId` (défaut `"3eme"`), `seriesId`, `seriesLabel` (défaut `"3ème"`), `examGoal`, `xp Int @default(0)`, `dataSaver Boolean @default(false)`, `kind String @default("student")` (`student` | `teacher`), `updatedAt`. Prénom et nom restent sur `User`.
  - `LessonProgress` : `userId`, `lessonId`, `completed`, `isFavorite`, `bestQuizScore Int?`, `bestQuizTotal Int?`, `updatedAt` ; `@@unique([userId, lessonId])`.
  - `TdProgress` : `userId`, `tdId`, `completedExercises Int[]`, `drafts Json @default("{}")` ; `@@unique([userId, tdId])`.
  - `DissertationProgress` : `userId`, `annaleId`, `unlocked`, `draft String @default("")`, `onPaper` ; `@@unique([userId, annaleId])`.
  - `MockExamResult` : `userId`, `examLevel`, `subject`, `format`, `scoreOn20 Decimal @db.Decimal(4,2)`, `mention`, `durationSeconds`, `details Json`, `createdAt` ; `@@index([userId, createdAt])`.
  - `AiUsageDaily` : `userId`, `usageDate DateTime @db.Date`, `messageCount Int @default(0)` ; `@@unique([userId, usageDate])`.
  - Les tables de la phase 3 (`FeaturedItem`, `TeacherAssignment`, `AssignmentSubmission`) sont dans la tâche 8.

- [ ] **Step 1: Écrire les modèles** puis générer le SQL en comparant la base réelle au nouveau schéma : `cd frontend && set -a && . ./.env.local && set +a && mkdir -p prisma/migrations/6_daraji_core && npx prisma migrate diff --from-schema-datasource prisma/schema.prisma --to-schema-datamodel prisma/schema.prisma --script > prisma/migrations/6_daraji_core/migration.sql`. Relire le SQL : il ne doit contenir que des `CREATE TABLE` / `CREATE INDEX` / clés étrangères des nouveaux modèles.
- [ ] **Step 2: Appliquer** `pnpm db:migrate:deploy` → « All migrations have been successfully applied ».
- [ ] **Step 3: Lancer** `pnpm typecheck && pnpm test` → PASS.
- [ ] **Step 4: Commit** `feat(daraji-api): tables de progrès élève (profil, leçons, TD, dissertations, examens, quota IA)`

### Task 5: Route de synchronisation

**Files:**
- Create: `frontend/src/app/api/daraji/sync/route.ts`, `route.test.ts`

**Interfaces:**
- Produces : `GET /api/daraji/sync` → `{ profile: StudentProfileDTO | null, lessons: LessonRowDTO[], td: TdRowDTO[], dissertations: DissRowDTO[] }` ; `PUT /api/daraji/sync` corps `{ profile, lessons, td, dissertations }` (même forme, champs en camelCase comme les modèles) → `{ ok: true }`. Le profil met aussi à jour `User.firstName` / `lastName` / `name`.
- Limites zod : `lessons` ≤ 2000 lignes, `td` ≤ 500, `dissertations` ≤ 200, `draft` tronqué à 4000 caractères, `drafts` JSON ≤ 64 Ko sérialisé.

- [ ] **Step 1: Tests** — `GET` sans auth → `401` ; `PUT` sans CSRF → `403` ; `PUT` avec `xp: 10` alors que la base a `xp: 50` → la base garde `50` (règle « max » de l'ancien code) ; `PUT` avec 2001 leçons → `400` ; `PUT` valide appelle `upsert` par ligne dans **une** transaction.
- [ ] **Step 2: Lancer** → FAIL. **Step 3: Implémenter.** **Step 4: Lancer** → PASS.
- [ ] **Step 5: Commit** `feat(daraji-api): synchronisation des progrès élève`

### Task 6: Résultats d'examens blancs

**Files:**
- Create: `frontend/src/app/api/daraji/mock-exams/route.ts`, `route.test.ts`

**Interfaces:**
- Produces : `POST /api/daraji/mock-exams` `{ examLevel, subject, format, scoreOn20 (0–20), mention, durationSeconds (≥ 0), details }` → `201 { id }`.

- [ ] **Step 1: Tests** — `scoreOn20: 21` → `400` ; sans auth → `401` ; valide → `201`.
- [ ] **Step 2: Lancer** → FAIL. **Step 3: Implémenter.** **Step 4: Lancer** → PASS.
- [ ] **Step 5: Commit** `feat(daraji-api): enregistrement des examens blancs`

### Task 7: Client Daraji : synchro et examens

**Files:**
- Modify: `src/lib/cloud.js` (ajout de `syncLocalToCloud(store)`, `scheduleCloudSync(store)`, `saveMockExamResultCloud(entry)`, `MOCK_EXAMS_KEY`), `src/views/tdView.js`, `src/views/methodoView.js`, `src/views/mockExamView.js`, `src/app.js`, `sw.js`

**Interfaces:**
- Consumes : routes des tâches 5 et 6.
- Produces : `syncLocalToCloud(store)` → `{ synced: boolean, reason?: 'guest' | 'network_error', pulledProfile?: boolean }`, même fusion locale que `syncLocalToSupabase` (TD : union des exercices ; dissertations : OU logique ; leçons via `store.hydrateFromCloud`). `hydrateFromCloud` reçoit le profil converti au format snake_case qu'il attend aujourd'hui (pas de changement dans `store.js`).

- [ ] **Step 1: Porter les trois fonctions** dans `cloud.js` (conversion camelCase ↔ snake_case dans `cloud.js` uniquement) ; remplacer les imports dans les vues ; incrémenter `CACHE_NAME`.
- [ ] **Step 2: Vérifier à la main** : en invité, terminer une leçon, un exercice de TD et un examen blanc ; se connecter → `GET /api/daraji/sync` (onglet Réseau) renvoie ces progrès ; vider le localStorage, recharger, se reconnecter → les progrès reviennent.
- [ ] **Step 3: Commit** `feat(daraji): synchronisation des progrès via izikit`

## Phase 2 bis — L'administration dans Daraji (tâches 23 à 25, après la phase 2)

Aujourd'hui `#/admin` s'ouvre avec un code PIN vérifié dans le navigateur (`DEFAULT_LOCAL_ADMIN_PIN = '2026'` dans `src/views/adminView.js`) : n'importe qui peut entrer. Le rôle du compte izikit le remplace.

### Task 23: Accès admin de Daraji par le rôle du compte

**Files:** Modify: `src/views/adminView.js`, `src/app.js`, `src/lib/cloud.js`, `sw.js`

**Interfaces:**
- Consumes : `GET /api/daraji/session` → `user.role` (déjà renvoyé).
- Produces (`cloud.js`) : `isCloudAdmin()` → `true` si `getCurrentUser()?.role` vaut `ADMIN` ou `SUPERADMIN`.

- [ ] **Step 1:** `isAdminMode()` s'appuie sur `isCloudAdmin()` ; le PIN, son hachage en localStorage, le double-clic « accès fondateur » et le lien `Admin` du pied de page (visible de tous) sont retirés. Un non-admin qui ouvre `#/admin` voit « Réservé aux administrateurs » et un bouton de connexion.
- [ ] **Step 2: Vérifier à la main** : invité et élève → refusés ; compte SUPERADMIN → la vue s'ouvre et la barre admin apparaît. Cache `sw.js` incrémenté.
- [ ] **Step 3: Commit** `feat(daraji): accès admin par le rôle du compte, fin du code PIN`

### Task 24: Écrans d'administration dans Daraji

**Files:** Modify: `src/lib/cloud.js`, `src/views/adminView.js`, `sw.js`

**Interfaces:**
- Consumes (routes izikit existantes, protégées par `requireAdmin`) : `GET /api/admin/users`, `PATCH /api/admin/users/[id]/status`, `PATCH /api/admin/users/[id]/role` (SUPERADMIN), `GET /api/admin/subscriptions`, `PATCH /api/admin/subscriptions/[id]`, `GET /api/admin/email-queue`.
- Produces (`cloud.js`) : `fetchAdminUsers({ page, q })`, `setAdminUserStatus(id, status)`, `setAdminUserRole(id, role)`, `fetchAdminSubscriptions({ page, status })`, `updateAdminSubscription(id, action)`, `fetchAdminEmailQueue({ page })` → `{ ok, data?, error? }`, sans jamais lever d'exception.

- [ ] **Step 1:** onglets dans `#/admin` : Élèves (recherche, suspendre / réactiver, rôle pour un SUPERADMIN), Pass (liste, activer / annuler), Emails (file d'envoi). Textes en français, sans emoji ; une erreur 403 affiche « Réservé aux administrateurs ».
- [ ] **Step 2: Vérifier à la main** avec le compte SUPERADMIN : lister, suspendre puis réactiver un compte de test, voir la file d'emails. Cache `sw.js` incrémenté.
- [ ] **Step 3: Commit** `feat(daraji): élèves, Pass et emails dans l'admin de Daraji`

### Task 25: Les administrateurs reviennent aussi sur Daraji

**Files:** Modify: `frontend/src/lib/client-app.ts` (+ test), `frontend/src/components/AppShell.tsx`, `frontend/src/app/(auth)/login/page.tsx`, `CLAUDE.md`

- [ ] **Step 1: Tests** : `studentRedirectTarget` renvoie Daraji pour tous les rôles quand `CLIENT_APP_URL` est défini (renommer en `clientRedirectTarget`) ; lancer → FAIL ; implémenter ; lancer → PASS.
- [ ] **Step 2:** la page `/login` d'izikit, sans `next`, renvoie vers `CLIENT_APP_URL`. Les pages d'izikit restent accessibles seulement quand `CLIENT_APP_URL` est vide (développement d'izikit seul). CLAUDE.md mis à jour.
- [ ] **Step 3: Commit** `feat(daraji-api): tout le monde revient sur Daraji après connexion`

## Phase 3 — Espace prof, « À la une », statistiques admin

### Task 8: Modèles et routes « À la une » et devoirs

**Files:**
- Modify: `frontend/prisma/schema.prisma` ; Create: `frontend/prisma/migrations/7_daraji_teacher/migration.sql`
- Create: `frontend/src/app/api/daraji/featured/route.ts`, `frontend/src/app/api/daraji/assignments/route.ts`, `frontend/src/app/api/daraji/assignments/[code]/route.ts`, `frontend/src/app/api/daraji/assignments/[code]/submissions/route.ts`, `frontend/src/app/api/daraji/submissions/route.ts`, chacune avec `route.test.ts`

**Interfaces:**
- Modèles : `FeaturedItem` (`classId`, `lessonId`, `tag`, `title`, `description`, `imageUrl` défaut `"./assets/images/exam-prep.jpg"`, `displayOrder`, `isActive`) ; `TeacherAssignment` (`code @unique`, `teacherUserId String?` → `User` `onDelete: SetNull`, `teacherName`, `className`, `classId`, `subjectId`, `lessonIds String[]`, `questionCount` 1–30, `dueDate String`) ; `AssignmentSubmission` (`assignmentId` → cascade, `studentUserId String?` → SetNull, `studentName`, `score`, `total`, `missedQuestions String[]`, `submittedAt`).
- Routes :
  - `GET /api/daraji/featured` (public, actifs triés par `displayOrder`) ; `POST` (admin) → `201`.
  - `POST /api/daraji/assignments` (invité accepté via `optionalAuth`, `teacherName` ≥ 2 caractères, `code` ≥ 4, rate-limit par IP 20 / heure) ; `GET /api/daraji/assignments/[code]` (public).
  - `POST /api/daraji/assignments/[code]/submissions` (invité accepté, `studentName` ≥ 2, `0 ≤ score ≤ total`, rate-limit par IP 60 / heure).
  - `GET /api/daraji/submissions?codes=a,b` (public, ≤ 50 codes) → `{ [code]: Submission[] }` triés par date décroissante.

- [ ] **Step 1: Modèles + migration** (même méthode que la tâche 4), appliquer.
- [ ] **Step 2: Tests des routes** : `POST featured` sans rôle admin → `403` ; `score > total` → `400` ; code inconnu → `404` ; 51 codes → `400` ; 21e devoir de la même IP dans l'heure → `429`.
- [ ] **Step 3: Lancer** → FAIL. **Step 4: Implémenter.** **Step 5: Lancer** → PASS.
- [ ] **Step 6: Commit** `feat(daraji-api): « À la une », devoirs et copies`

### Task 9: Statistiques admin et client Daraji (prof, accueil, admin)

**Files:**
- Create: `frontend/src/app/api/daraji/admin/stats/route.ts`, `route.test.ts`
- Modify: `src/lib/cloud.js`, `src/views/teacherView.js`, `src/views/homeView.js`, `src/views/adminView.js`, `sw.js`

**Interfaces:**
- Produces : `GET /api/daraji/admin/stats` (admin) → `{ featuredCount, assignmentsCount, submissionsCount, usersCount, activePassCount }`. Dans `cloud.js` : `fetchCloudFeaturedItems`, `getCachedCloudFeatured`, `saveCloudFeaturedItem`, `createCloudAssignment`, `fetchCloudAssignmentByCode`, `submitCloudAssignment`, `fetchCloudSubmissionsByCodes`, `fetchCloudAdminStats` (mêmes retours qu'aujourd'hui, objets convertis en snake_case là où les vues l'attendent).

- [ ] **Step 1: Test de la route** (non-admin → `403`, admin → les 5 compteurs) ; lancer → FAIL ; implémenter ; lancer → PASS.
- [ ] **Step 2: Porter les fonctions client** et remplacer les imports ; incrémenter `CACHE_NAME`.
- [ ] **Step 3: Vérifier à la main** : un prof invité crée un devoir, un élève invité le rend avec le code, la copie apparaît chez le prof ; un admin (`pnpm db:make-superadmin <email>`) ajoute un élément « À la une » visible sur l'accueil.
- [ ] **Step 4: Commit** `feat(daraji): espace prof, « À la une » et stats admin via izikit`

## Phase 4 — Pass Daraji et Moneroo

### Task 10: Souscriptions au format Daraji

**Files:**
- Modify: `frontend/prisma/schema.prisma` (`Subscription`) ; Create: `frontend/prisma/migrations/8_daraji_pass/migration.sql`
- Modify: `frontend/src/lib/subscription-plans.ts`, `frontend/src/app/api/subscriptions/route.ts` (+ test), `frontend/src/app/api/admin/subscriptions/[id]/route.ts` (+ test), `frontend/src/app/(app)/subscription/page.tsx`, `frontend/src/app/(app)/subscription/useSubscriptions.ts`

**Interfaces:**
- `Subscription` gagne `provider String @default("moneroo")`, `amountFcfa Int`, `externalRef String? @unique` ; `status` prend `PENDING | ACTIVE | CANCELED | EXPIRED | FAILED`. Aucune ligne réelle n'existe : la migration peut rendre `amountFcfa` obligatoire sans valeur par défaut.
- `PLAN_IDS = ['MONTHLY', 'QUARTERLY', 'ANNUAL']` ; `PLANS[id] = { label, amountFcfa, days }` avec 2000 / 30, 5000 / 90, 15000 / 365 ; `PERIOD_DAYS` supprimé (remplacé par `days`).
- `POST /api/subscriptions` est supprimé (la souscription naît dans le checkout, tâche 12) ; `GET` et `PATCH cancel` restent. L'activation admin utilise `PLANS[plan].days`.

- [ ] **Step 1: Adapter les tests** existants (`subscriptions`, `admin/subscriptions/[id]`) aux nouvelles formules ; lancer → FAIL.
- [ ] **Step 2: Modifier modèle, migration, constantes, routes et page** (la page liste les 3 formules et son bouton « Payer » appelle le checkout de la tâche 12 — d'ici là, bouton désactivé).
- [ ] **Step 3: Appliquer la migration** ; lancer `pnpm typecheck && pnpm lint && pnpm test` → PASS.
- [ ] **Step 4: Commit** `feat(daraji-api): formules du Pass Daraji dans les souscriptions`

### Task 11: Client Moneroo

**Files:**
- Create: `frontend/src/lib/server/payments/moneroo.ts`, `moneroo.test.ts`
- Modify: `.env.example` (`MONEROO_SECRET_KEY`, `MONEROO_WEBHOOK_SECRET`), `frontend/src/lib/server/env.ts`

**Interfaces:**
- Produces :
  - `initMonerooPayment(input: { amountFcfa: number, description: string, customer: { email: string, firstName: string, lastName: string }, returnUrl: string, metadata: Record<string, string> }): Promise<{ paymentId: string, checkoutUrl: string }>` — `POST https://api.moneroo.io/v1/payments/initialize`, devise `XOF`, montant entier.
  - `fetchMonerooPayment(paymentId: string): Promise<{ status: string, amount: number, currency: string, metadata: Record<string, string> } | null>` — `GET https://api.moneroo.io/v1/payments/{id}/verify`.
  - `verifyMonerooSignature(rawBody: string, signature: string | null, secret: string): boolean` — HMAC-SHA256 hexadécimal du corps brut, comparaison à temps constant, préfixe `sha256=` toléré.
- Reprendre la logique et les URL exactes de `api/payment-checkout.js` et `api/payment-webhook.js` (source de vérité pour les champs Moneroo).

- [ ] **Step 1: Tests** (fetch mocké) : signature valide → `true`, modifiée d'un caractère → `false`, `null` → `false` ; `initMonerooPayment` envoie `currency: 'XOF'` et l'en-tête `Authorization: Bearer <clé>` ; réponse Moneroo en erreur → exception avec le statut HTTP.
- [ ] **Step 2: Lancer** → FAIL. **Step 3: Implémenter.** **Step 4: Lancer** → PASS (y compris `env-shape.test.ts`).
- [ ] **Step 5: Commit** `feat(daraji-api): client Moneroo (paiement, vérification, signature)`

### Task 12: Checkout du Pass

**Files:**
- Create: `frontend/src/app/api/daraji/payments/checkout/route.ts`, `route.test.ts`

**Interfaces:**
- Consumes : `initMonerooPayment`, `PLANS`.
- Produces : `POST /api/daraji/payments/checkout` `{ plan: 'MONTHLY' | 'QUARTERLY' | 'ANNUAL', returnUrl?: string }` (auth + CSRF ; `returnUrl` validé par `isAllowedNext`, défaut `APP_URL + '/#/compte'`) → crée une `Subscription` `PENDING` (`externalRef` = `paymentId`), renvoie `{ checkoutUrl }`. `409 SUBSCRIPTION_EXISTS` si un Pass `ACTIVE` non expiré existe ; `503 PAYMENTS_DISABLED` sans `MONEROO_SECRET_KEY`.

- [ ] **Step 1: Tests** — formule inconnue → `400` ; sans clé → `503` ; Pass actif → `409` ; succès → une ligne `PENDING` avec `amountFcfa: 2000` pour `MONTHLY` et `checkoutUrl` renvoyé.
- [ ] **Step 2: Lancer** → FAIL. **Step 3: Implémenter.** **Step 4: Lancer** → PASS.
- [ ] **Step 5: Commit** `feat(daraji-api): création du paiement du Pass`

### Task 13: Webhook Moneroo

**Files:**
- Create: `frontend/src/app/api/webhooks/moneroo/route.ts`, `route.test.ts`

**Interfaces:**
- Consumes : `verifyMonerooSignature`, `fetchMonerooPayment`, `createNotification` (type `PAYMENT_RECEIVED`).
- Produces : `POST /api/webhooks/moneroo` (pas de CSRF : appel serveur à serveur ; signature dans l'en-tête `X-Moneroo-Signature`). Lit le corps brut (`await req.text()`), vérifie la signature, re-interroge Moneroo, puis dans une transaction : statut `success` + montant égal à `amountFcfa` + devise `XOF` → `ACTIVE`, `currentPeriodStart = now`, `currentPeriodEnd = now + days` ; sinon `FAILED`. Toujours `200` après une signature valide (Moneroo ne doit pas réessayer en boucle).

- [ ] **Step 1: Tests** — signature invalide → `401` et aucune écriture ; paiement `success` au bon montant → `ACTIVE` + notification ; second appel pour la même souscription déjà `ACTIVE` → aucune modification de `currentPeriodEnd` ; montant `1000` pour une souscription à `2000` → `FAILED` ; `externalRef` inconnu → `200` sans écriture.
- [ ] **Step 2: Lancer** → FAIL. **Step 3: Implémenter.** **Step 4: Lancer** → PASS.
- [ ] **Step 5: Commit** `feat(daraji-api): webhook Moneroo et activation du Pass`

### Task 14: Paiement côté Daraji

**Files:**
- Modify: `src/views/homeView.js` (seul appel de paiement, ligne 582), `src/lib/cloud.js`, `sw.js`

**Interfaces:**
- Consumes : `POST /api/daraji/payments/checkout`, `GET /api/daraji/session`.
- Produces : `startPassCheckout(plan: 'MONTHLY' | 'QUARTERLY' | 'ANNUAL'): Promise<{ ok: boolean, checkoutUrl?: string, error?: string }>` dans `cloud.js` ; les anciennes clés `monthly` / `quarterly` / `annual` des vues sont converties en majuscules dans cette fonction.

- [ ] **Step 1: Porter l'appel** de `homeView.js` vers `startPassCheckout`, puis `location.href = checkoutUrl` ; au retour sur `#/compte`, appeler `refreshActiveSubscription()`. Incrémenter `CACHE_NAME`.
- [ ] **Step 2: Vérifier à la main** avec les clés de test Moneroo : paiement test → webhook reçu (en local : exposer le port 3000 avec un tunnel et déclarer `https://<tunnel>/api/webhooks/moneroo` chez Moneroo) → l'assistant IA et les corrigés se déverrouillent après rechargement.
- [ ] **Step 3: Commit** `feat(daraji): paiement du Pass via izikit et Moneroo`

## Phase 5 — Assistant IA

### Task 15: Route de chat IA avec quotas

**Files:**
- Create: `frontend/src/app/api/daraji/ai-chat/route.ts`, `route.test.ts`, `frontend/src/lib/server/ai/chat-provider.ts`
- Modify: `.env.example` (`GEMINI_API_KEY`, `GEMINI_MODEL`, `OPENAI_API_KEY`, `OPENAI_MODEL`), `frontend/src/lib/server/env.ts`

**Interfaces:**
- Produces : `askModel(messages: { role: 'user' | 'assistant', content: string }[], system: string): Promise<string>` (Gemini si `GEMINI_API_KEY`, sinon OpenAI, sinon erreur `AI_DISABLED` ; prompt système, modèles par défaut `gemini-2.0-flash` / `gpt-4o-mini` et format de requête repris de `api/ai-chat.js`). `POST /api/daraji/ai-chat` `{ messages, lessonContext? }` → `{ reply, remaining: number | null }` ; quota : Pass actif → illimité (`remaining: null`) ; compte sans Pass → 20 / jour via `AiUsageDaily` (incrément atomique `upsert` + `increment`) ; invité → 5 / jour par IP via le magasin de rate-limit Redis existant ; dépassement → `429 { error: 'QUOTA_EXCEEDED' }`. Messages : ≤ 20, contenu ≤ 4000 caractères chacun.

- [ ] **Step 1: Tests** (`askModel` mocké) — sans clé IA → `503` ; compte au 21e message du jour → `429` ; Pass actif au 50e message → `200` ; 21 messages dans la requête → `400` ; invité 6e message → `429`.
- [ ] **Step 2: Lancer** → FAIL. **Step 3: Implémenter.** **Step 4: Lancer** → PASS.
- [ ] **Step 5: Commit** `feat(daraji-api): assistant IA avec quotas`

### Task 16: Assistant côté Daraji

**Files:**
- Modify: `src/views/assistantView.js` (appel ligne 384), `src/views/homeView.js`, `sw.js`

- [ ] **Step 1: Remplacer** `fetch('/api/ai-chat', …)` par `apiFetch('/api/daraji/ai-chat', …)` (plus d'en-tête `Authorization`) ; message français sur `429` : « Quota du jour atteint. Le Pass Daraji débloque l'assistant sans limite. » Incrémenter `CACHE_NAME`.
- [ ] **Step 2: Vérifier à la main** : invité (5 messages puis blocage), compte sans Pass (compteur), compte avec Pass.
- [ ] **Step 3: Commit** `feat(daraji): assistant IA via izikit`

## Phase 6 — Bascule et retrait de Supabase

### Task 17: Production et nettoyage

**Files:**
- Modify: `vercel.json` (racine, projet Daraji), `sw.js`, `CLAUDE.md`, `.env.daraji.example`, `STATUS.md`
- Delete: `api/ai-chat.js`, `api/config.js`, `api/payment-checkout.js`, `api/payment-webhook.js`, `src/lib/supabase.js`

**Interfaces:**
- `vercel.json` : `rewrites` vers `https://<hôte izikit>` pour `/api/:path*`, `/_next/:path*`, `/login`, `/signup`, `/verify-email`, `/forgot-password`, `/reset-password` (les liens des emails d'izikit pointent vers `APP_URL`, qui devient le domaine de Daraji). Les fichiers `api/*.js` doivent être supprimés : sur Vercel, un fichier existant passe avant une réécriture.
- Variables du projet Vercel izikit : `APP_URL=https://daradjisn.com`, `GOOGLE_REDIRECT_URI=https://daradjisn.com/api/auth/oauth/google/callback` (à ajouter aussi dans Google Cloud), clés Moneroo et IA. URL du webhook à déclarer chez Moneroo : `https://daradjisn.com/api/webhooks/moneroo`.

- [ ] **Step 1: Vérifier qu'aucun import ne reste** : `grep -rn "supabase" src index.html sw.js` → aucune ligne.
- [ ] **Step 2: Supprimer** les fichiers, retirer `./src/lib/supabase.js` d'`ASSETS`, incrémenter `CACHE_NAME`, écrire les `rewrites`.
- [ ] **Step 3: Mettre à jour `CLAUDE.md`** (Daraji s'appuie sur izikit ; paiement = `/api/daraji/payments/checkout` + `/api/webhooks/moneroo`) en gardant ce que verrouille `claude-md-shape.test.ts` ; lancer `pnpm test` → PASS.
- [ ] **Step 4: Recette sur un déploiement de prévisualisation** (avec accord du propriétaire pour pousser) : Google, inscription par email, synchro, devoir, paiement test, assistant.
- [ ] **Step 5: Commit** `feat(daraji): bascule complète sur izikit, retrait de Supabase`
