import express from "express";
import authUser from "../middlewares/authUser.js";
import { 
  addReview, 
  getProductReviews 
} from "../controller/review.controller.js";

const router = express.Router();

router.post("/add", authUser, addReview);
router.get("/:productId", getProductReviews);

export default router;