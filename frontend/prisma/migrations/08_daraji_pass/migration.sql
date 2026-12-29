-- AlterTable
ALTER TABLE "Subscription" ADD COLUMN     "amountFcfa" INTEGER NOT NULL,
ADD COLUMN     "externalRef" TEXT,
ADD COLUMN     "provider" TEXT NOT NULL DEFAULT 'moneroo';

-- CreateIndex
CREATE UNIQUE INDEX "Subscription_externalRef_key" ON "Subscription"("externalRef");

