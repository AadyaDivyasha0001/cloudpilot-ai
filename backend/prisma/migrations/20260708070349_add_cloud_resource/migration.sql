-- CreateEnum
CREATE TYPE "ResourceType" AS ENUM ('EC2', 'S3', 'RDS', 'LAMBDA', 'EBS', 'IAM', 'VPC', 'CLOUDFRONT');

-- CreateTable
CREATE TABLE "CloudResource" (
    "id" TEXT NOT NULL,
    "resourceId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "ResourceType" NOT NULL,
    "region" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "tags" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "accountId" TEXT NOT NULL,

    CONSTRAINT "CloudResource_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CloudResource" ADD CONSTRAINT "CloudResource_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "CloudAccount"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
