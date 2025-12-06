-- AlterTable
ALTER TABLE "groceries" ADD COLUMN     "house_id" TEXT;

-- AddForeignKey
ALTER TABLE "groceries" ADD CONSTRAINT "groceries_house_id_fkey" FOREIGN KEY ("house_id") REFERENCES "home"("id") ON DELETE SET NULL ON UPDATE CASCADE;
