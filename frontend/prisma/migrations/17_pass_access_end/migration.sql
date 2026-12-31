-- Fin d'accès fixe du Pass « Année scolaire » : date figée à la création du paiement.
-- Colonne optionnelle, sans valeur par défaut : les Pass déjà vendus restent à NULL et
-- gardent leur calcul (début + durée figée). Aucune ligne existante n'est modifiée.
ALTER TABLE "Subscription" ADD COLUMN "accessEndsAt" TIMESTAMP(3);
