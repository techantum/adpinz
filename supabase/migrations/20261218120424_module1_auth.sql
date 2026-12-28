/*
  Warnings:

  - You are about to drop the column `email` on the `OtpToken` table. All the data in the column will be lost.
  - Added the required column `destination` to the `OtpToken` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "AccountStatus" AS ENUM ('ACTIVE', 'SUSPENDED', 'INACTIVE');

-- CreateEnum
CREATE TYPE "OnboardingStatus" AS ENUM ('PENDING_ROLE', 'PENDING_PROFILE', 'COMPLETE');

-- CreateEnum
CREATE TYPE "ProviderOnboardingStatus" AS ENUM ('PROFILE_INCOMPLETE', 'VERIFICATION_PENDING', 'SUBMITTED_FOR_APPROVAL', 'UNDER_REVIEW', 'APPROVED', 'CHANGES_REQUIRED', 'SUSPENDED', 'INACTIVE');

-- CreateEnum
CREATE TYPE "OtpPurpose" AS ENUM ('EMAIL_LOGIN', 'MOBILE_VERIFY', 'EMAIL_CHANGE', 'MOBILE_CHANGE', 'STEP_UP', 'IDENTITY_CHECK');

-- CreateEnum
CREATE TYPE "InvitationStatus" AS ENUM ('PENDING', 'ACCEPTED', 'EXPIRED', 'REVOKED');

-- DropIndex
DROP INDEX "OtpToken_email_idx";

-- AlterTable
ALTER TABLE "OtpToken" DROP COLUMN "email",
ADD COLUMN     "attempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "consumedAt" TIMESTAMP(3),
ADD COLUMN     "destination" TEXT NOT NULL,
ADD COLUMN     "purpose" "OtpPurpose" NOT NULL DEFAULT 'EMAIL_LOGIN';

-- AlterTable
ALTER TABLE "PlatformSetting" ADD COLUMN     "highValueBookingAmount" DECIMAL(12,2) NOT NULL DEFAULT 500000,
ADD COLUMN     "otpExpiryMinutes" INTEGER NOT NULL DEFAULT 10,
ADD COLUMN     "otpMaxAttempts" INTEGER NOT NULL DEFAULT 5,
ADD COLUMN     "otpMaxResends" INTEGER NOT NULL DEFAULT 5,
ADD COLUMN     "resendCooldownSeconds" INTEGER NOT NULL DEFAULT 30,
ADD COLUMN     "stepUpMinutes" INTEGER NOT NULL DEFAULT 15;

-- AlterTable
ALTER TABLE "ServiceProvider" ADD COLUMN     "bankAccount" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "contactName" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "onboardingStatus" "ProviderOnboardingStatus" NOT NULL DEFAULT 'PROFILE_INCOMPLETE',
ADD COLUMN     "primaryCategory" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "city" TEXT,
ADD COLUMN     "companyName" TEXT,
ADD COLUMN     "onboardingStatus" "OnboardingStatus" NOT NULL DEFAULT 'COMPLETE',
ADD COLUMN     "pendingEmail" TEXT,
ADD COLUMN     "phoneCountryCode" TEXT DEFAULT '+91',
ADD COLUMN     "phoneVerifiedAt" TIMESTAMP(3),
ADD COLUMN     "status" "AccountStatus" NOT NULL DEFAULT 'ACTIVE',
ADD COLUMN     "termsAcceptedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "OtpThrottle" (
    "id" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "purpose" "OtpPurpose" NOT NULL,
    "sendCount" INTEGER NOT NULL DEFAULT 0,
    "windowStart" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSentAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lockedUntil" TIMESTAMP(3),

    CONSTRAINT "OtpThrottle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthActivity" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "email" TEXT,
    "action" TEXT NOT NULL,
    "detail" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuthActivity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StepUpGrant" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StepUpGrant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProviderMembership" (
    "id" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "roleTitle" TEXT NOT NULL DEFAULT 'Owner / Admin',
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProviderMembership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Invitation" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "roleTitle" TEXT NOT NULL,
    "invitedById" TEXT NOT NULL,
    "status" "InvitationStatus" NOT NULL DEFAULT 'PENDING',
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Invitation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "OtpThrottle_destination_purpose_key" ON "OtpThrottle"("destination", "purpose");

-- CreateIndex
CREATE INDEX "AuthActivity_userId_createdAt_idx" ON "AuthActivity"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "StepUpGrant_userId_idx" ON "StepUpGrant"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "ProviderMembership_providerId_userId_key" ON "ProviderMembership"("providerId", "userId");

-- CreateIndex
CREATE INDEX "Invitation_email_status_idx" ON "Invitation"("email", "status");

-- CreateIndex
CREATE INDEX "OtpToken_destination_purpose_idx" ON "OtpToken"("destination", "purpose");

-- AddForeignKey
ALTER TABLE "AuthActivity" ADD CONSTRAINT "AuthActivity_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StepUpGrant" ADD CONSTRAINT "StepUpGrant_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProviderMembership" ADD CONSTRAINT "ProviderMembership_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "ServiceProvider"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProviderMembership" ADD CONSTRAINT "ProviderMembership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Invitation" ADD CONSTRAINT "Invitation_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "ServiceProvider"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Invitation" ADD CONSTRAINT "Invitation_invitedById_fkey" FOREIGN KEY ("invitedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
