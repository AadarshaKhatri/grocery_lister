-- AlterTable
ALTER TABLE "groceries" ALTER COLUMN "price" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "splits" ALTER COLUMN "share_amount" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "paid_amount" SET DATA TYPE DOUBLE PRECISION;

-- CreateTable
CREATE TABLE "receipt" (
    "id" TEXT NOT NULL,
    "total_amount" DOUBLE PRECISION NOT NULL,
    "split_amount" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "receipt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "receipt_members" (
    "id" TEXT NOT NULL,
    "receipt_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "amount_spent" DOUBLE PRECISION NOT NULL,
    "shared_owned" DOUBLE PRECISION NOT NULL,
    "net_balance" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "receipt_members_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment_flows" (
    "id" TEXT NOT NULL,
    "receipt_id" TEXT NOT NULL,
    "from_user_id" TEXT NOT NULL,
    "to_user_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payment_flows_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "receipt_id_key" ON "receipt"("id");

-- CreateIndex
CREATE UNIQUE INDEX "receipt_members_id_key" ON "receipt_members"("id");

-- CreateIndex
CREATE UNIQUE INDEX "payment_flows_id_key" ON "payment_flows"("id");

-- AddForeignKey
ALTER TABLE "receipt_members" ADD CONSTRAINT "receipt_members_receipt_id_fkey" FOREIGN KEY ("receipt_id") REFERENCES "receipt"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "receipt_members" ADD CONSTRAINT "receipt_members_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment_flows" ADD CONSTRAINT "payment_flows_receipt_id_fkey" FOREIGN KEY ("receipt_id") REFERENCES "receipt"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment_flows" ADD CONSTRAINT "payment_flows_from_user_id_fkey" FOREIGN KEY ("from_user_id") REFERENCES "user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment_flows" ADD CONSTRAINT "payment_flows_to_user_id_fkey" FOREIGN KEY ("to_user_id") REFERENCES "user_model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
