# Redesign de l'administration Daraji : conception

Approuvée par le propriétaire le 2026-12-29 (« oui, vas-y avec ce plan »).

## Intention

L'administration `#/admin` de Daraji est un outil d'exploitation quotidien : voir d'un coup d'œil si la plateforme marche, puis agir vite. Aujourd'hui c'est une rangée de 16 onglets ronds. La maquette `daradji-admin/maquette/Main.dc.html` (et `Mobile.dc.html`) propose une barre latérale de 8 sections avec sous-onglets, une page « Vue d'ensemble » et une fiche élève en tiroir.

## Buts

- Nouvelle coque : barre latérale de 8 sections, sous-onglets, mobile d'abord (la barre devient une rangée défilante sous 760 px), aux couleurs de la maquette.
- Les panneaux existants sont déplacés dans la coque sans changer leur logique, leurs routes ni leurs droits.
- Page « Vue d'ensemble » alimentée par des chiffres réels uniquement, revenus en brut, commission de 5 % et net.
- Fiche élève en tiroir latéral.

## Non-buts et anti-buts

- Aucune migration de base de données. Aucune route existante modifiée.
- Aucune donnée fictive : un chiffre qui n'existe pas en base n'est pas affiché, et la liste de ces manques est donnée au propriétaire.
- Pas de changement du paiement, de l'accès Pass, ni de « Tout débloquer » et « Réinitialiser l'aperçu » (réglages de navigateur conservés tels quels).
- Pas de Passerelles (aucune fonction existante), pas de répartition Wave / Orange Money (aucune colonne).

## Contraintes

- Daraji reste du JS vanilla sans build. Le serveur est izikit (Next.js, Prisma, Neon).
- Accès admin vérifié côté serveur sur la nouvelle route (ADMIN ou SUPERADMIN).
- Travail sur la branche `admin-redesign` créée depuis `main`. Aucun push sans accord explicite. `CACHE_NAME` incrémenté et nouveaux fichiers ajoutés à `ASSETS`.

## Approches

1. **Coque + route de statistiques dédiée (retenue).** Un `adminSections.js` décrit les 8 sections, la coque les rend, une route `/api/admin/overview` en lecture seule fournit la Vue d'ensemble. Coût : une route et ses tests. Avantage : chiffres exacts et cohérents avec l'onglet Paiements.
2. Coque seule, Vue d'ensemble reprenant les compteurs existants. Plus court, mais ni graphique ni répartition : la page serait pauvre.
3. Réécriture complète d'`adminView.js` en modules. Plus propre à terme, mais risque de casser des fonctions admin existantes que la règle « conserver toutes les fonctions » interdit.

## Décisions

- Sections et sous-onglets (clés existantes d'`activeAdminTab` conservées) :
  - Vue d'ensemble : `overview` (nouveau)
  - Élèves & Comptes : `students`, `passes`
  - Abonnements & Tarifs : `pricing`, `promos`
  - Paiements & Revenus : `payments`
  - Contenu & Signalements : `catalog`, `reports`, `lessons`, `quiz`, `featured`, `classes`
  - Assistant : `assistant`
  - Annonces & Emails : `announcements`, `emails`
  - Paramètres & Audit : `settings`, `audit`
- Vue d'ensemble, calculable en base : élèves inscrits, Pass actifs (ACTIVE et fin de période future), inscriptions de la période, revenus de la période (brut, commission, net), conversion (élèves ayant au moins un paiement confirmé sur le total des élèves), questions à l'assistant aujourd'hui, signalements ouverts ; graphiques revenus et inscriptions par période (7 j, 30 j, 90 j, 12 mois) ; élèves par classe et Terminale par série ; derniers paiements, dernières inscriptions, derniers signalements.
- Non calculable, donc absent : « Actifs 7 j / 30 j » (aucune date de dernière connexion ni d'activité fiable), méthode de paiement Wave / Orange, Passerelles.
- Revenus de la Vue d'ensemble : mêmes règles que l'onglet Paiements (`PAID_WHERE`, `revenueFrom`), donc mêmes totaux pour une même période.

## Reste au constructeur

Les détails de style (espacements, rayons) suivent la maquette ; les jetons existants de `styles/tokens.css` sont préférés aux valeurs en dur quand ils correspondent.
