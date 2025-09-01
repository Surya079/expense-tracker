import express from "express";
import {
  addTransaction,
  deleteTransaction,
  getTransactionByuserId,
  getTransactionSummary,
} from "../controller/transactionController.js";

const router = express.Router();

router.get("/:userId", getTransactionByuserId);

router.post("/", addTransaction);

router.delete("/:id", deleteTransaction);

router.get("/summary/:userId", getTransactionSummary);

export default router;
