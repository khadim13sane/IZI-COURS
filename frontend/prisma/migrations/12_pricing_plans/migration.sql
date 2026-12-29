-- Tarifs du Pass Daraji lus en base (au lieu d'être codés en dur).
CREATE TABLE "PricingPlan" (
  "id" TEXT NOT NULL,
  "code" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "priceFcfa" INTEGER NOT NULL,
  "durationDays" INTEGER NOT NULL,
  "badge" TEXT,
  "benefits" TEXT[],
  "active" BOOLEAN NOT NULL DEFAULT true,
  "version" INTEGER NOT NULL DEFAULT 1,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "PricingPlan_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "PricingPlan_code_check" CHECK ("code" IN ('MONTHLY','QUARTERLY','ANNUAL')),
  CONSTRAINT "PricingPlan_price_check" CHECK ("priceFcfa" >= 100),
  CONSTRAINT "PricingPlan_duration_check" CHECK ("durationDays" BETWEEN 1 AND 730)
);
CREATE UNIQUE INDEX "PricingPlan_code_key" ON "PricingPlan"("code");

CREATE TABLE "PricingHistory" (
  "id" TEXT NOT NULL,
  "planId" TEXT NOT NULL,
  "oldPriceFcfa" INTEGER NOT NULL,
  "newPriceFcfa" INTEGER NOT NULL,
  "oldDurationDays" INTEGER NOT NULL,
  "newDurationDays" INTEGER NOT NULL,
  "changedById" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "PricingHistory_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "PricingHistory_planId_fkey" FOREIGN KEY ("planId") REFERENCES "PricingPlan"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE INDEX "PricingHistory_planId_createdAt_idx" ON "PricingHistory"("planId", "createdAt");

-- Tarifs actuels (identiques à ceux codés jusqu'ici).
INSERT INTO "PricingPlan" ("id","code","name","priceFcfa","durationDays","badge","benefits","updatedAt") VALUES
  ('plan_monthly','MONTHLY','Pass mensuel',2000,30,NULL,ARRAY[]::TEXT[],CURRENT_TIMESTAMP),
  ('plan_quarterly','QUARTERLY','Pass trimestriel',5000,90,'−17 %',ARRAY[]::TEXT[],CURRENT_TIMESTAMP),
  ('plan_annual','ANNUAL','Pass annuel',15000,365,'−37 %',ARRAY[]::TEXT[],CURRENT_TIMESTAMP);
