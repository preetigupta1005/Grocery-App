import express from "express";
import authUser from "../middlewares/authUser.js";
import { 
  getUserRecommendations,
  updateViewedProduct,
  updatePurchasedProduct,
  updateCartProduct,
  updateWishlistProduct
} from "../controller/recommendation.controller.js";

const router = express.Router();

// Get user recommendations
router.get("/", authUser, getUserRecommendations);

// Update viewed product
router.post("/view", authUser, updateViewedProduct);

// Update purchased product
router.post("/purchase", authUser, updatePurchasedProduct);

// Update cart product
router.post("/cart", authUser, updateCartProduct);

// Update wishlist product
router.post("/wishlist", authUser, updateWishlistProduct);

export default router;