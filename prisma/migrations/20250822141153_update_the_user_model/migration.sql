/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `user_model` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "user_model_name_key" ON "public"."user_model"("name");
