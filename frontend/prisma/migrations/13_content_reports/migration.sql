-- Signalements d'erreurs de contenu (leçons, TD, annales, quiz).
CREATE TABLE "ContentReport" (
  "id" TEXT NOT NULL,
  "userId" TEXT,
  "kind" TEXT NOT NULL,
  "targetId" TEXT NOT NULL,
  "targetLabel" TEXT NOT NULL,
  "message" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'NEW',
  "priority" TEXT NOT NULL DEFAULT 'NORMAL',
  "handledById" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ContentReport_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "ContentReport_kind_check" CHECK ("kind" IN ('lesson','td','annale','quiz','other')),
  CONSTRAINT "ContentReport_status_check" CHECK ("status" IN ('NEW','IN_PROGRESS','FIXED')),
  CONSTRAINT "ContentReport_priority_check" CHECK ("priority" IN ('LOW','NORMAL','HIGH'))
);
CREATE INDEX "ContentReport_status_createdAt_idx" ON "ContentReport"("status", "createdAt");
CREATE INDEX "ContentReport_userId_createdAt_idx" ON "ContentReport"("userId", "createdAt");
ALTER TABLE "ContentReport" ADD CONSTRAINT "ContentReport_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
