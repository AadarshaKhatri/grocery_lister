/*
  Warnings:

  - Added the required column `groc_id` to the `receipt` table without a default value. This is not possible if the table is not empty.
  - Added the required column `house_id` to the `receipt` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "receipt" ADD COLUMN     "groc_id" TEXT NOT NULL,
ADD COLUMN     "house_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "receipt" ADD CONSTRAINT "receipt_groc_id_fkey" FOREIGN KEY ("groc_id") REFERENCES "groceries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "receipt" ADD CONSTRAINT "receipt_house_id_fkey" FOREIGN KEY ("house_id") REFERENCES "home"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
