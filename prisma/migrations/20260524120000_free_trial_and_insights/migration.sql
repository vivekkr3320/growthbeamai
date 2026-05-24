-- AlterTable
ALTER TABLE "User" ADD COLUMN "freeLeadsRemaining" INTEGER NOT NULL DEFAULT 10;

-- AlterTable
CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");

-- AlterTable
ALTER TABLE "LeadSearch" ADD COLUMN "freeLeadsUsed" INTEGER NOT NULL DEFAULT 0;
