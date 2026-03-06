import { prisma } from "../lib/prisma";

export const processPayment = async (
  walletId: number,
  userId: number,
  vendor: string,
  amount: number,
) => {
  return prisma.$transaction(async (tx) => {
    const updated = await tx.wallet.updateMany({
      where: {
        id: walletId,
        balance: { gte: amount },
      },
      data: {
        balance: { decrement: amount },
      },
    });

    if (updated.count === 0) {
      await tx.transaction.create({
        data: {
          walletId,
          userId,
          vendor,
          amount,
          status: "failed",
        },
      });

      return { success: false };
    }

    await tx.transaction.create({
      data: {
        walletId,
        userId,
        vendor,
        amount,
        status: "success",
      },
    });

    return { success: true };
  });
};
