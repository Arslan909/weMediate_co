-- AlterTable
ALTER TABLE "public"."Transation" ALTER COLUMN "buyer_id" DROP NOT NULL,
ALTER COLUMN "commission" SET DEFAULT 1;
