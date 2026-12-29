-- AlterTable
ALTER TABLE "Subscription" ADD COLUMN     "checkoutMode" TEXT,
ADD COLUMN     "checkoutRequest" JSONB,
ADD COLUMN     "checkoutSessionId" TEXT,
ADD COLUMN     "checkoutUrl" TEXT,
ADD COLUMN     "idempotencyKey" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Subscription_idempotencyKey_key" ON "Subscription"("idempotencyKey");

-- CreateIndex
CREATE UNIQUE INDEX "Subscription_checkoutSessionId_key" ON "Subscription"("checkoutSessionId");


-- Une seule souscription PENDING Moneriz par élève : deux clics simultanés
-- retrouvent la même tentative (même référence, même clé d'idempotence).
CREATE UNIQUE INDEX "Subscription_one_pending_moneriz_per_user"
  ON "Subscription"("userId")
  WHERE "status" = 'PENDING' AND "provider" = 'moneriz';
