/*
  Warnings:

  - You are about to drop the `_Members` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `reciver_id` to the `invitation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."_Members" DROP CONSTRAINT "_Members_A_fkey";

-- DropForeignKey
ALTER TABLE "public"."_Members" DROP CONSTRAINT "_Members_B_fkey";

-- AlterTable
ALTER TABLE "public"."invitation" ADD COLUMN     "reciver_id" TEXT NOT NULL;

-- DropTable
DROP TABLE "public"."_Members";

-- AddForeignKey
ALTER TABLE "public"."invitation" ADD CONSTRAINT "invitation_reciver_id_fkey" FOREIGN KEY ("reciver_id") REFERENCES "public"."user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
