-- CreateTable
CREATE TABLE "public"."invitation" (
    "id" TEXT NOT NULL,
    "house_id" TEXT NOT NULL,
    "sender_id" TEXT NOT NULL,
    "reciver_id" TEXT NOT NULL,

    CONSTRAINT "invitation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "invitation_id_key" ON "public"."invitation"("id");

-- AddForeignKey
ALTER TABLE "public"."invitation" ADD CONSTRAINT "invitation_house_id_fkey" FOREIGN KEY ("house_id") REFERENCES "public"."home"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."invitation" ADD CONSTRAINT "invitation_sender_id_fkey" FOREIGN KEY ("sender_id") REFERENCES "public"."user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."invitation" ADD CONSTRAINT "invitation_reciver_id_fkey" FOREIGN KEY ("reciver_id") REFERENCES "public"."user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
