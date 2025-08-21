-- CreateEnum
CREATE TYPE "public"."UserRoles" AS ENUM ('USER', 'ADMIN');

-- CreateTable
CREATE TABLE "public"."user_model" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "public"."UserRoles" NOT NULL DEFAULT 'USER',
    "password" TEXT,
    "pfp" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_model_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_model_email_key" ON "public"."user_model"("email");
