/*
  Warnings:

  - Added the required column `accessKeyId` to the `CloudAccount` table without a default value. This is not possible if the table is not empty.
  - Added the required column `authTag` to the `CloudAccount` table without a default value. This is not possible if the table is not empty.
  - Added the required column `encryptedSecretKey` to the `CloudAccount` table without a default value. This is not possible if the table is not empty.
  - Added the required column `iv` to the `CloudAccount` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "CloudAccount" DROP CONSTRAINT "CloudAccount_userId_fkey";

-- AlterTable
ALTER TABLE "CloudAccount" ADD COLUMN     "accessKeyId" TEXT NOT NULL,
ADD COLUMN     "authTag" TEXT NOT NULL,
ADD COLUMN     "encryptedSecretKey" TEXT NOT NULL,
ADD COLUMN     "iv" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "CloudAccount" ADD CONSTRAINT "CloudAccount_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
