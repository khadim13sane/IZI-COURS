-- À exécuter UNE fois sur chaque base déjà migrée (production, branches Neon, bases locales),
-- AVANT de déployer le code qui renomme les dossiers 0_… à 9_… en 00_… à 09_….
-- Les migrations 10 à 16 gardent leur nom. Le SQL des migrations ne change pas : les
-- sommes de contrôle restent valables. Rejouable sans effet (ne touche que les noms à 1 chiffre).
UPDATE "_prisma_migrations"
SET "migration_name" = '0' || "migration_name"
WHERE "migration_name" ~ '^[0-9]_';
