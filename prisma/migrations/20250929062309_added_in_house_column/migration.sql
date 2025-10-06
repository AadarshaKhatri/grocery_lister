/*
  Warnings:

  - The values [USER] on the enum `UserRoles` will be removed. If these variants are still used in the database, this will fail.
  - A unique constraint covering the columns `[id]` on the table `user_model` will be added. If there are existing duplicate values, this will fail.
  - Made the column `password` on table `user_model` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "public"."Split_Status" AS ENUM ('NOT_COMPLETED', 'COMPLETED');

-- AlterEnum
BEGIN;
CREATE TYPE "public"."UserRoles_new" AS ENUM ('MEMBER', 'NONMEMBER', 'ADMIN');
ALTER TABLE "public"."user_model" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "public"."user_model" ALTER COLUMN "role" TYPE "public"."UserRoles_new" USING ("role"::text::"public"."UserRoles_new");
ALTER TYPE "public"."UserRoles" RENAME TO "UserRoles_old";
ALTER TYPE "public"."UserRoles_new" RENAME TO "UserRoles";
DROP TYPE "public"."UserRoles_old";
ALTER TABLE "public"."user_model" ALTER COLUMN "role" SET DEFAULT 'NONMEMBER';
COMMIT;

-- AlterTable
ALTER TABLE "public"."user_model" ADD COLUMN     "in_house" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "role" SET DEFAULT 'NONMEMBER',
ALTER COLUMN "password" SET NOT NULL;

-- CreateTable
CREATE TABLE "public"."home" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "admin_id" TEXT NOT NULL,
    "created" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "home_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."home_Member" (
    "id" TEXT NOT NULL,
    "house_id" TEXT NOT NULL,
    "member_id" TEXT NOT NULL,
    "joined_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "home_Member_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."groceries" (
    "id" TEXT NOT NULL,
    "shop_name" TEXT NOT NULL,
    "month" TEXT,
    "price" INTEGER NOT NULL,
    "buyer_id" TEXT NOT NULL,
    "status" "public"."Split_Status" NOT NULL DEFAULT 'NOT_COMPLETED',
    "created_At" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "groceries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."splits" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "groc_id" TEXT NOT NULL,
    "share_amount" INTEGER NOT NULL,
    "paid_amount" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "splits_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "home_id_key" ON "public"."home"("id");

-- CreateIndex
CREATE UNIQUE INDEX "home_Member_id_key" ON "public"."home_Member"("id");

-- CreateIndex
CREATE UNIQUE INDEX "groceries_id_key" ON "public"."groceries"("id");

-- CreateIndex
CREATE UNIQUE INDEX "splits_id_key" ON "public"."splits"("id");

-- CreateIndex
CREATE UNIQUE INDEX "user_model_id_key" ON "public"."user_model"("id");

-- AddForeignKey
ALTER TABLE "public"."home" ADD CONSTRAINT "home_admin_id_fkey" FOREIGN KEY ("admin_id") REFERENCES "public"."user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."home_Member" ADD CONSTRAINT "home_Member_house_id_fkey" FOREIGN KEY ("house_id") REFERENCES "public"."home"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."home_Member" ADD CONSTRAINT "home_Member_member_id_fkey" FOREIGN KEY ("member_id") REFERENCES "public"."user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."groceries" ADD CONSTRAINT "groceries_buyer_id_fkey" FOREIGN KEY ("buyer_id") REFERENCES "public"."user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."splits" ADD CONSTRAINT "splits_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."splits" ADD CONSTRAINT "splits_groc_id_fkey" FOREIGN KEY ("groc_id") REFERENCES "public"."groceries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
