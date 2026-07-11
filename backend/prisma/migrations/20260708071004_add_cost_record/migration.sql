-- CreateTable
CREATE TABLE "CostRecord" (
    "id" TEXT NOT NULL,
    "service" TEXT NOT NULL,
    "cost" DECIMAL(12,2) NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "billingDate" TIMESTAMP(3) NOT NULL,
    "usageHours" DOUBLE PRECISION,
    "usageQuantity" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resourceId" TEXT NOT NULL,

    CONSTRAINT "CostRecord_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CostRecord" ADD CONSTRAINT "CostRecord_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "CloudResource"("id") ON DELETE CASCADE ON UPDATE CASCADE;
