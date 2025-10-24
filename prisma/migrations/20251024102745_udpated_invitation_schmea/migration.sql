/*
  Warnings:

  - You are about to drop the column `reciver_id` on the `invitation` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."invitation" DROP CONSTRAINT "invitation_reciver_id_fkey";

-- AlterTable
ALTER TABLE "public"."invitation" DROP COLUMN "reciver_id";

-- CreateTable
CREATE TABLE "public"."_Members" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_Members_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_Members_B_index" ON "public"."_Members"("B");

-- AddForeignKey
ALTER TABLE "public"."_Members" ADD CONSTRAINT "_Members_A_fkey" FOREIGN KEY ("A") REFERENCES "public"."invitation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_Members" ADD CONSTRAINT "_Members_B_fkey" FOREIGN KEY ("B") REFERENCES "public"."user_model"("id") ON DELETE CASCADE ON UPDATE CASCADE;
