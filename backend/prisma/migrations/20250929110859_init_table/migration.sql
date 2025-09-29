-- CreateTable
CREATE TABLE "public"."binanceUsers" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "depositAddress" TEXT NOT NULL,
    "privateKey" TEXT NOT NULL,
    "balance" DOUBLE PRECISION NOT NULL DEFAULT 0,

    CONSTRAINT "binanceUsers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "binanceUsers_username_key" ON "public"."binanceUsers"("username");

-- CreateIndex
CREATE UNIQUE INDEX "binanceUsers_depositAddress_key" ON "public"."binanceUsers"("depositAddress");

-- CreateIndex
CREATE UNIQUE INDEX "binanceUsers_privateKey_key" ON "public"."binanceUsers"("privateKey");
