-- Codes promo du Pass : table PromoCode, et deux colonnes sur Subscription (nullable / valeur par défaut :
-- les lignes existantes ne sont pas modifiées).
CREATE TABLE "PromoCode" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "value" INTEGER NOT NULL,
    "maxUses" INTEGER,
    "endsAt" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PromoCode_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "PromoCode_kind_check" CHECK ("kind" IN ('PERCENT','FIXED')),
    CONSTRAINT "PromoCode_value_check" CHECK ("value" > 0 AND ("kind" <> 'PERCENT' OR "value" <= 90)),
    CONSTRAINT "PromoCode_maxUses_check" CHECK ("maxUses" IS NULL OR "maxUses" > 0)
);

CREATE UNIQUE INDEX "PromoCode_code_key" ON "PromoCode"("code");

ALTER TABLE "Subscription" ADD COLUMN "promoCodeId" TEXT,
ADD COLUMN "discountFcfa" INTEGER NOT NULL DEFAULT 0;

CREATE INDEX "Subscription_promoCodeId_idx" ON "Subscription"("promoCodeId");

ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_promoCodeId_fkey" FOREIGN KEY ("promoCodeId") REFERENCES "PromoCode"("id") ON DELETE SET NULL ON UPDATE CASCADE;
