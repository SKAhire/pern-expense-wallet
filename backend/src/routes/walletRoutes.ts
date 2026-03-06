import { Router } from "express";
import {
  getBusinessUnits,
  payExpense,
  getTransactions,
  resetWallet,
} from "../controllers/walletController";

const router = Router();

router.get("/business-units", getBusinessUnits);

router.post("/pay", payExpense);

router.get("/transactions/:walletId", getTransactions);

router.post("/reset", resetWallet);

export default router;
