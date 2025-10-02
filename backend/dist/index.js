import express from "express";
import { HDNodeWallet, Wallet } from "ethers6";
import { mnemonicToSeed } from "bip39";
import dotenv from "dotenv";
dotenv.config();
import { MNEUMONICS } from "./config.js";
import { PrismaClient } from "@prisma/client";
const prismaClient = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
//Generating seed from a menomonic
const seed = mnemonicToSeed(MNEUMONICS);
app.post("/signup", async (req, res) => {
    const { username, password } = req.body;
    const user = await prismaClient.binanceUsers.create({
        data: {
            username,
            password,
        },
    });
    // Derivation path for HD wallet
    // m/44'/60' -> Ethereum standard path
    // user.id is used as account index, so each user gets a unique wallet
    const derivationPath = `m/44'/60'/${user.id}/0/0`;
    // Generate HD wallet root node from the seed
    const hdNode = HDNodeWallet.fromSeed(await seed);
    // Derive a child wallet from the root using derivation path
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
//# sourceMappingURL=index.js.map