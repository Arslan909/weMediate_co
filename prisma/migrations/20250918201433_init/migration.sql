-- CreateEnum
CREATE TYPE "public"."Status" AS ENUM ('AWAITING_SELLER', 'AWAITING_BUYER', 'COMPLETED');

-- CreateTable
CREATE TABLE "public"."Transation" (
    "id" TEXT NOT NULL,
    "seller_id" TEXT NOT NULL,
    "buyer_id" TEXT NOT NULL,
    "product" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "commission" INTEGER NOT NULL,
    "status" "public"."Status" NOT NULL DEFAULT 'AWAITING_SELLER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Transation_pkey" PRIMARY KEY ("id")
);
