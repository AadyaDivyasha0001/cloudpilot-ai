-- CreateTable
CREATE TABLE "BillingForecast" (
    "id" TEXT NOT NULL,
    "forecastMonth" TEXT NOT NULL,
    "predictedCost" DECIMAL(12,2) NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "modelName" TEXT NOT NULL,
    "generatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "accountId" TEXT NOT NULL,

    CONSTRAINT "BillingForecast_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "BillingForecast_accountId_idx" ON "BillingForecast"("accountId");

-- CreateIndex
CREATE INDEX "BillingForecast_forecastMonth_idx" ON "BillingForecast"("forecastMonth");

-- CreateIndex
CREATE INDEX "CloudAccount_userId_idx" ON "CloudAccount"("userId");

-- CreateIndex
CREATE INDEX "CloudAccount_provider_idx" ON "CloudAccount"("provider");

-- CreateIndex
CREATE INDEX "CloudAccount_status_idx" ON "CloudAccount"("status");

-- CreateIndex
CREATE INDEX "CloudResource_accountId_idx" ON "CloudResource"("accountId");

-- CreateIndex
CREATE INDEX "CloudResource_type_idx" ON "CloudResource"("type");

-- CreateIndex
CREATE INDEX "CloudResource_region_idx" ON "CloudResource"("region");

-- CreateIndex
CREATE INDEX "CloudResource_status_idx" ON "CloudResource"("status");

-- CreateIndex
CREATE INDEX "CostRecord_resourceId_idx" ON "CostRecord"("resourceId");

-- CreateIndex
CREATE INDEX "CostRecord_billingDate_idx" ON "CostRecord"("billingDate");

-- CreateIndex
CREATE INDEX "Recommendation_resourceId_idx" ON "Recommendation"("resourceId");

-- CreateIndex
CREATE INDEX "Recommendation_priority_idx" ON "Recommendation"("priority");

-- CreateIndex
CREATE INDEX "Recommendation_status_idx" ON "Recommendation"("status");

-- CreateIndex
CREATE INDEX "ResourceMetric_resourceId_idx" ON "ResourceMetric"("resourceId");

-- CreateIndex
CREATE INDEX "ResourceMetric_timestamp_idx" ON "ResourceMetric"("timestamp");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- AddForeignKey
ALTER TABLE "BillingForecast" ADD CONSTRAINT "BillingForecast_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "CloudAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
