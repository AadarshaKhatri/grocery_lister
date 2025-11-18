/*
  Warnings:

  - Added the required column `amount` to the `payment_flows` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "payment_flows" ADD COLUMN     "amount" DOUBLE PRECISION NOT NULL;
