/*
  Warnings:

  - You are about to drop the column `groc_id` on the `receipt` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."receipt" DROP CONSTRAINT "receipt_groc_id_fkey";

-- AlterTable
ALTER TABLE "receipt" DROP COLUMN "groc_id";
