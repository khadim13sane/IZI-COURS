# Daraji — Guide d'Architecture & Mémoire Projet (`Gemini.md`)

> Ce document sert de référence centrale pour le fondateur et pour tout futur assistant IA travaillant sur **Daraji**. Il résume la mission du produit, l'ensemble des fonctionnalités implémentées, l'arborescence exacte, la stack technique, les choix de design et les règles strictes à respecter.

---

## 1. Ce que fait l'application

**Daraji** est une plateforme éducative web **mobile-first, ultra-légère, sans publicité et utilisable hors ligne (PWA)** conçue pour les collégiens et lycéens du **Sénégal** (de la **6ème à la Terminale**, toutes séries : S1, S2, L1, L2, G), conforme aux programmes officiels du Ministère de l'Éducation nationale du Sénégal (MEN), de la DEXCO (**BFEM**) et de l'Office du Baccalauréat (**BAC**).

Objectifs clés :
- Permettre à un élève de réviser partout (même en 3G faible ou sans connexion) : cours structurés, fiches mémo, flashcards, audio, exercices corrigés, Travaux Dirigés (TD), quiz interactifs, annales BFEM/BAC et tuteur IA.
- Offrir un modèle économique adapté au Sénégal (**Gratuit 0 FCFA** + **Pass Daraji** en FCFA sans renouvellement automatique via **Wave** et **Orange Money**).
- Intégrer des boucles virales et familiales locales (défis quiz WhatsApp, résumé de progression WhatsApp pour les parents, devoirs en 1 clic pour les professeurs).

---

## 2. Toutes les fonctionnalités implémentées

### Parcours Élève & Navigation
- **Accueil & Hero animé** (`src/views/homeView.js`, `src/components/animatedHeadline.js`) : logo SVG Daraji animé en cascade + titre dynamique (`AnimatedHeadline` avec `CLS = 0` et respect de `prefers-reduced-motion`).
- **Onboarding en 2 écrans** (`src/components/onboardingModal.js`) : affiché à la première visite (prénom, classe/série Sénégal, objectif annuel), sauvegardé dans `localStorage`, modifiable depuis l'onglet Compte. Compte à rebours **BFEM / BAC** automatique pour la 3ème et la Terminale.
- **Navigation complète** :
  - **Page Classe** (`#/classe/:classId`) : liste des matières de la classe.
  - **Page Matière** (`#/classe/:classId/:subjectId`) : en-tête programme officiel, volume horaire, partage WhatsApp/lien, 5 cartes ressources (Cours, Exercices, TD, Fiches mémo, Quiz), chapitres regroupés par grande partie avec pilules d'accès direct, encart latéral « Ce que tu dois savoir faire ».
  - **Page Leçon** (`#/lecon/:lessonId`) : cours complet avec rendu mathématique **KaTeX**, schémas SVG (`diagrams.js`), bouton « Enregistrer hors ligne » (~Ko estimés), **Mode Écoute Audio** (`lessonAudioPlayer.js` : lecteur MP3 ou synthèse vocale `window.speechSynthesis` `fr-FR` avec vitesses `1x / 1.25x / 1.5x` et recul 10s), **Fiche mémo & Lexique**, **Flashcards · Révision Express** (`flashcardsWidget.js` : flip 3D + swipe mobile + auto-évaluation « À revoir / Je maîtrise » + `+15 XP`), exercices corrigés et **Quiz** (`quizWidget.js`).

### Travaux Dirigés (TD) — Style manuel scolaire (`#/td/:tdId`)
- **Lecteur académique** (`src/views/tdView.js`, `src/data/td/`): mode Papier activé par défaut (ou adaptatif), zoom (`-`, `100 %`, `+`), plein écran, hors ligne, partage, impression PDF (`@media print` avec choix *Énoncés seuls* ou *Énoncés + Corrigés débloqués*).
- **Structure standardisée** : Introduction, Rappels de la leçon, Méthode (4 étapes), Légende `★ / ★★ / ★★★`, Sommaire cliquable, Partie A (exercices guidés) & Partie B (problèmes de synthèse contextualisés au Sénégal en FCFA), séparation Énoncés / Corrigés.
- **Verrouillage pédagogique anti-spoil** : corrigés masqués et absents du DOM visible par défaut ; l'élève doit valider son effort (brouillon texte, case « brouillon sur papier » ou photo brouillon) sur chaque exercice pour débloquer **uniquement** son corrigé (`+5 XP`, persistant par `td.id` dans `localStorage`).

### Méthodo & Dissertations + Annales 2020–2025 (`#/methodo`)
- Accessible depuis **Ressources** et placé en encart dédié en haut de la matière **Français** (3ème, Seconde, Première, Terminale).
- **Cloisonnement strict par niveau** (`3ème · BFEM`, `Seconde · Lycée`, `Première · Lycée`, `Terminale · BAC`) : aucun mélange entre collège et lycée.
- **4 sous-onglets** (`src/views/methodoView.js`, `src/data/methodoData.js`, `src/data/annalesDissertations.js`) :
  1. **Savoir-faire (Méthodes)** : fiches pas à pas adaptées au niveau.
  2. **Dissertations corrigées** : sujets types avec plan et transitions.
  3. **Annales de dissertation (2020–2025)** : 6 sujets **3ème (BFEM)** (`annalesDissBfem.js`) et 6 sujets **Terminale (BAC)** (`annalesDissBac.js`), filtrables par année et matière.
     - Énoncé seul en haut (zéro spoil) ; correction **verrouillée et absente du DOM** en bas jusqu'à validation de l'essai (`+15 XP`).
     - Chaque corrigé débloqué suit le **standard officiel en 5 blocs** : (1) Analyse au brouillon (mots-clés, reformulation, hors-sujets à éviter, problématique), (2) Introduction intégralement rédigée, (3) Développement détaillé & rédigé avec encadrés *Transition*, (4) Conclusion intégralement rédigée, (5) Grille du correcteur `/20` (`/6`, `/6`, `/4`, `/4`) + citations utiles.
  4. **Banque de citations & auteurs** : filtrable + copie en 1 clic.
- Bouton « Faire évaluer mon plan par l'Assistant Daraji » pré-remplissant `#/assistant`.

### Assistant Daraji unifié (`#/assistant`)
- **Interface unique plein écran 2 colonnes** (`src/views/assistantView.js`, `src/components/assistantDrawer.js`) :
  - Colonne gauche : historique local **24 h** (`localStorage` avec expiration auto, photos jamais stockées).
  - Colonne droite : contexte automatique (classe, matière, leçon), **Mode Coach (socratique)** activé par défaut, import/photo d'exercice (`accept="image/*" capture="environment"`), explication en **wolof**, 4 pilules rapides (`Expliquer une leçon`, `Résoudre un exercice en photo`, `Une méthode`, `Me faire réviser`), rendu KaTeX, jauge de crédits.
  - Relais serveur sécurisé prêt dans `api/ai-chat.js` avec repli transparent hors ligne.

### Examens, Viralité, Profs, Parents & Conversion
- **Annales & Examen Blanc Chronométré** (`#/annales`, `#/examen-blanc`, `annalesView.js`, `mockExamView.js`) : épreuve Express (20 min) ou Conditions réelles, chrono avec alerte 5 min, corrections masquées pendant l'épreuve, barème interactif `/20` et historique dans le suivi.
- **Défi entre amis WhatsApp** (`#/defi`, `challengeView.js`) : partage d'un lien léger contenant le score et les 5 mêmes questions, écran comparatif face-à-face sans inscription.
- **Espace Prof · Devoir en 1 clic** (`#/prof`, `#/devoir`, `teacherView.js`) : création d'un devoir en 30 s, partage sur le groupe WhatsApp de la classe, tableau de bord résultats.
- **Compte, Espace Parent & Hors-ligne** (`#/compte`, `accountView.js`) : résumé WhatsApp pour les parents (leçons terminées, moyenne aux quiz, série de jours), gestionnaire de leçons hors ligne avec poids estimé et bouton « Tout nettoyer », toggle **Mode Économiseur de data**, carte d'installation PWA (`beforeinstallprompt` + guide iOS 2 étapes).
- **Tarifs Sénégal** (bandeau `components/passBanner.js` sur l’accueil, cartes dans `passView.js` à `#/tarifs`) : Gratuit (0 FCFA) vs Pass Daraji (2 000 F/mois, 5 000 F/trimestre, « Année scolaire » à 14 000 F jusqu’à une date de fin fixe, vendue de la rentrée à fin février ; sans renouvellement auto) + badges Wave & Orange Money reliés à `api/payment-checkout.js` et `api/payment-webhook.js`.
- **Espace Admin & Mode Admin sans restriction** (`#/admin`, `/admin`, `adminView.js`) :
  - Accès : `/#/admin`, `Cmd+Shift+A` / `Ctrl+Shift+A`, double-clic sur `© 2026 Daraji`, lien discret `Admin` dans le footer.
  - PIN par défaut local : `2026` (modifiable via « Changer mon PIN » en hash SHA-256 local, ou via `window.__DARAJI_ADMIN_PIN` / backend auth).
  - Barre persistante en haut (`Mode Admin actif · Tableau de bord Admin · Tout débloquer : ON/OFF · Quitter`) : quand `ON`, débloque immédiatement tous les corrigés de TD, toutes les annales de dissertation, les quotas IA (`Mode Admin · Illimité`), le badge Pass Daraji et le bouton `Gérer « À la une »`.

---

## 3. Structure des fichiers

```text
IZI COURS/
├── index.html                    # Point d'entrée unique (fonts, KaTeX, CSS, module src/app.js)
├── manifest.json                 # Manifeste PWA Daraji
├── sw.js                         # Service Worker PWA (cache versionné : daraji-cache-v73)
├── vercel.json                   # Configuration déploiement & routes API Vercel
├── .env.daraji.example           # Modèle des variables d'environnement Daraji (Supabase, IA, Paiement, Admin)
├── Gemini.md                     # Ce fichier de référence projet
├── assets/                       # Logo SVG Daraji + illustrations (hero, exam-prep, offline-study)
├── styles/
│   ├── tokens.css                # Variables CSS (couleurs violet/corail/or, Mode Clair & Sombre)
│   ├── base.css                  # Reset, typographie, accessibilité
│   ├── layout.css                # Conteneurs, grilles, header, footer
│   └── components.css            # Composants UI, TD Papier, Assistant, Corrections, Barre Admin
├── api/                          # Vercel Serverless Functions (backend sécurisé)
│   ├── config.js                 # Expose uniquement les clés publiques non sensibles
│   ├── ai-chat.js                # Relais IA côté serveur + quota journalier
│   ├── payment-checkout.js       # Initialisation paiement Wave / Orange Money
│   └── payment-webhook.js        # Réception & vérification signature webhook paiement
├── supabase/
│   └── schema.sql                # Schéma PostgreSQL + politiques RLS strictes (profiles, progress, subscriptions...)
└── src/
    ├── app.js                    # Routeur hash (#/...), barre Admin, footer, bootApp() sans race condition
    ├── lib/
    │   └── supabase.js           # Client Supabase + synchronisation silencieuse localStorage -> cloud
    ├── state/
    │   └── store.js              # État global (profil, classes, matières, leçons, progression, À la une, dataSaver)
    ├── utils/
    │   ├── dom.js                # escapeHtml, sanitizeImageDataUrl, validateImageFile, partage
    │   ├── mathFormat.js         # Parseur inline/bloc KaTeX ($...$, $$...$$) sans boîtes sombres ni italique forcé
    │   └── offline.js            # Enregistrement SW + statut réseau + cache leçons
    ├── components/               # Composants UI réutilisables (header, bottomNav, icons, quizWidget,
    │                             # flashcardsWidget, lessonAudioPlayer, animatedHeadline, onboardingModal,
    │                             # pwaInstall, assistantDrawer, breadcrumb, calloutBox, diagrams, toast, backToTop)
    ├── views/                    # Vues par route :
    │                             # homeView, classView, subjectView, categoryView, lessonView, tdView,
    │                             # methodoView, assistantView, annalesView, mockExamView, challengeView,
    │                             # teacherView, accountView, searchView, trackerView, adminView
    └── data/                     # Données pédagogiques 6ème -> Terminale :
                                  # curriculum.js, curriculumTracker.js, lessons.js + lessons-*.js (~90 fichiers),
                                  # annales.js + annales-*.js, methodoData.js, annalesDissertations.js,
                                  # annalesDissBfem.js, annalesDissBac.js, tdData.js + td/*.js
```

---

## 4. Technologies utilisées

- **Frontend** : HTML5, CSS3 (design tokens + `[data-theme="dark"]` / Clair), **JavaScript ES Modules natif (Zero-build, sans bundler requis)**. Tourne directement sur un serveur statique (`python3 -m http.server`) ou sur **Vercel**.
- **Rendu mathématique** : **KaTeX 0.16.11** (chargé via CDN dans `index.html`, formaté via `src/utils/mathFormat.js`).
- **Audio** : HTML5 `<audio>` + **Web Speech API** (`window.speechSynthesis` en `fr-FR`) en repli natif zéro-data.
- **Hors-ligne / PWA** : `manifest.json` + Service Worker (`sw.js`) en stratégie Network-First avec fallback Cache + `localStorage` / `sessionStorage`.
- **Backend / Production** : **Vercel Serverless Functions** (`/api/*.js`) + **Supabase** (PostgreSQL + Auth + RLS dans `supabase/schema.sql` et `src/lib/supabase.js`).
- **Tests rapides en CLI** : JavaScriptCore (`jsc -m -e "..."` sur macOS) pour valider les modules ES, les données et le rendu HTML des vues sans navigateur.

---

## 5. Décisions de design & Instructions strictes pour tout futur modèle IA

1. **Ne jamais réécrire l'interface existante** : le front-end Daraji (Hero, classes, matières, cours, TD, Méthodo, Assistant, Tarifs, FAQ, À la une) est validé. Toujours faire des modifications ciblées et incrémentales sans casser les vues ni les routes `#/...`.
2. **Zéro emoji brut dans le code source** (`.js`, `.css`, `.html`, `.svg`) : utiliser exclusivement les icônes SVG de `src/components/icons.js` via `renderIcon('nom', { size })`.
3. **Cache PWA (`sw.js`) obligatoire** : à chaque ajout de fichier JS/CSS ou modification notable, ajouter les nouveaux fichiers dans `ASSETS` et **incrémenter `CACHE_NAME`** (ex. `daraji-cache-v73` -> `daraji-cache-v74`).
4. **Démarrage ES Modules (`src/app.js`)** : conserver `bootApp()` avec vérification `if (document.readyState === 'loading')` — ne jamais revenir à un simple `window.addEventListener('DOMContentLoaded', ...)` qui provoque un écran vide sur un graphe de 130+ modules.
5. **Verrouillage pédagogique strict pour les élèves** :
   - Dans `tdView.js` et `methodoView.js`, **ne jamais injecter le texte des corrigés dans le DOM** tant que l'exercice/le sujet n'est pas débloqué (sauf si `isAdminBypassActive()` est `true`).
6. **Cloisonnement strict des niveaux & programme Sénégal** :
   - Ne jamais mélanger le contenu 3ème (BFEM) avec celui du Lycée / Terminale (BAC / Philosophie).
   - Ancrer les exemples et problèmes dans la réalité sénégalaise (Dakar, Thiès, Saint-Louis, Kaolack, Ziguinchor, Touba, FCFA, auteurs africains et universels).
   - **Zéro mention de concurrents** (`samacours`, `samaschool`, etc.) et zéro bannière « exemples fictifs de démonstration ».
7. **Rendu mathématique & thèmes** :
   - Les formules inline (`$...$`) doivent toujours rester `background: transparent`, `color: inherit`, sans boîte sombre ni italique forcé sur les chiffres et unités.
   - Tout nouveau composant doit être parfaitement lisible et contrasté en **Mode Sombre** (`:root[data-theme="dark"]`) **et** en **Mode Clair**.
8. **Sécurité** :
   - Toujours échapper les entrées utilisateur avec `escapeHtml()` et valider les images avec `validateImageFile()` / `sanitizeImageDataUrl()`.
   - Ne jamais exposer de clé secrète (`SUPABASE_SERVICE_ROLE_KEY`, clé API IA, secret webhook) dans `src/` ou `index.html` : tout secret reste côté serveur dans `/api/`.
9. **Workflow Git & vérification** :
   - Avant chaque commit, tester les modules modifiés avec `jsc -m` (rendu Élève + Admin, intégrité des données) et vérifier l'absence d'emojis bruts dans `src/`.
   - Ne jamais pousser (`git push`) sans demande explicite de l'utilisateur.
