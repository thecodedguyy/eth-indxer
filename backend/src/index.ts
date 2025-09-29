import express from "express";
import { HDNodeWallet, Wallet } from "ethers6";
import { mnemonicToSeed } from "bip39";
import dotenv from "dotenv";
dotenv.config();
import { MNEUMONICS } from "./config.js";
import { PrismaClient } from "./generated/prisma/index.js";

const prismaClient = new PrismaClient();
const seed = mnemonicToSeed(MNEUMONICS);
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const user = await prismaClient.binanceUsers.create({
    data: {
      username,
      password,
    },
  });
  const derivationPath = `m/44'/60'/${user.id}/0/0`;
  const hdNode = HDNodeWallet.fromSeed(await seed);
  const child = hdNode.derivePath(derivationPath);
  console.log(derivationPath);
  const updateUser = await prismaClient.binanceUsers.update({
    where: { id: user.id },
    data: {
      depositAddress: child.address,
      privateKey: child.privateKey,
    },
  });
  console.log(child.address);
  console.log(child.privateKey);
  console.log(child);
  res.json({ userId: updateUser.id });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
