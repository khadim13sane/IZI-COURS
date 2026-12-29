-- Durée du Pass figée sur la souscription (jours). Nullable : une ligne sans valeur
-- retombe sur la durée de sa formule, ce qui garde un déploiement progressif sans risque.
ALTER TABLE "Subscription" ADD COLUMN "durationDays" INTEGER;

-- Les lignes existantes reçoivent la durée que leur formule donnait jusqu'ici :
-- aucun Pass déjà vendu ni en attente ne change de durée.
UPDATE "Subscription"
SET "durationDays" = CASE "plan"
  WHEN 'MONTHLY' THEN 30
  WHEN 'QUARTERLY' THEN 90
  WHEN 'ANNUAL' THEN 365
  ELSE 30
END;
