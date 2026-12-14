# Pipeline local PDF → Chapitres DaradjiSN (`scripts/`)

Ce pipeline Node.js (ES Modules `.mjs`, sans Next.js ni TypeScript) découpe des PDF officiels du Sénégal (guides DEMSG, fascicules IA) chapitre par chapitre avec `pdf-lib`, puis génère des cours complets, originaux et alignés sur le schéma DaradjiSN via `gemini-2.5-flash` (`@google/genai`).

## 1. Configuration de la clé API

Crée un fichier `.env` à la racine du projet (ignoré par `.gitignore`, ne jamais committer la clé) :

```env
GEMINI_API_KEY=ta_cle_api_gemini_ici
```

## 2. Les 2 commandes à lancer

1. **Installer les dépendances du pipeline :**

```bash
npm install pdf-lib @google/genai dotenv
```

2. **Lancer l’extraction par lot à partir d’un sommaire :**

Copie `scripts/sommaire.example.json` en `scripts/sommaire.json`, indique le chemin de ton PDF et les pages de chaque chapitre, puis exécute :

```bash
node scripts/batch-extract.mjs scripts/sommaire.json
```

> **Reprise automatique :** si le script est interrompu, relance simplement la même commande — les chapitres déjà enregistrés dans `src/data/generated/[niveau]/[matiere]/[slug].json` sont ignorés automatiquement (ajoute `--force` pour régénérer).

## Extraire un seul chapitre manuellement

```bash
node scripts/extract-chapitre.mjs \
  --pdf ./pdfs/demsg-maths-3eme.pdf \
  --niveau 3eme \
  --matiere mathematiques \
  --serie "Tronc Commun" \
  --debut 5 \
  --fin 18 \
  --numero 1 \
  --titre "Racine carrée"
```

## Où sont enregistrés les fichiers ?

- Chapitre brut JSON : `src/data/generated/[niveau]/[matiere]/[slug].json`
- Index ES Module prêt pour DaradjiSN : `src/data/generated/index.js` (exporte `GENERATED_LESSONS` déjà adapté au format `LessonView` via `src/data/generated/adapter.js`).
- En fin de lot, le terminal affiche la liste des chapitres/exercices marqués `necessite_schema: true` pour préparer les figures SVG correspondantes.
