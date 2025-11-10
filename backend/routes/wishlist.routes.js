import express from "express";
import authUser from "../middlewares/authUser.js";
import { 
  addToWishlist, 
  removeFromWishlist, 
  getWishlist 
} from "../controller/wishlist.controller.js";

const router = express.Router();

router.post("/add", authUser, addToWishlist);
router.post("/remove", authUser, removeFromWishlist);
router.get("/", authUser, getWishlist);

export default router;