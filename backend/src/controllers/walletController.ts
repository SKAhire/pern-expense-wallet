import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { processPayment } from "../services/walletService";

export const getBusinessUnits = async (_req: Request, res: Response) => {
  const units = await prisma.businessUnit.findMany({
    include: {
      wallet: true,
      users: true,
    },
  });

res.json(units);
};

export const payExpense = async (req: Request, res: Response) => {
  const { walletId, userId, amount, vendor } = req.body;

  const result = await processPayment(walletId, userId, vendor, amount);

  res.json(result);
};

export const getTransactions = async (req: Request, res: Response) => {
  const walletId = Number(req.params.walletId);

  const tx = await prisma.transaction.findMany({
    where: { walletId },
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  res.json(tx);
};

export const resetWallet = async (req: Request, res: Response) => {
  const { walletId, balance } = req.body;

  await prisma.wallet.update({
    where: { id: walletId },
    data: { balance },
  });

  await prisma.transaction.deleteMany({
    where: { walletId },
  });

  res.json({ message: "wallet reset" });
};
