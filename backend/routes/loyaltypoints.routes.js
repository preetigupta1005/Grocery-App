import express from "express";
import authUser from "../middlewares/authUser.js";
import { 
  getLoyaltyPoints, 
  addLoyaltyPoints, 
  spendLoyaltyPoints, 
  getTransactionHistory 
} from "../controller/loyaltypoints.controller.js";

const router = express.Router();

// Get user's loyalty points balance
router.get("/", authUser, getLoyaltyPoints);

// Add loyalty points (admin only)
router.post("/add", authUser, addLoyaltyPoints);

// Spend loyalty points
router.post("/spend", authUser, spendLoyaltyPoints);

// Get transaction history
router.get("/transactions", authUser, getTransactionHistory);

export default router;