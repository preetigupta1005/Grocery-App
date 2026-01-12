import express from "express";
import authUser from "../middlewares/authUser.js";
import { 
  getUserNotifications, 
  markAsRead, 
  markAllAsRead 
} from "../controller/notification.controller.js";

const router = express.Router();

router.get("/", authUser, getUserNotifications);
router.post("/read", authUser, markAsRead);
router.post("/read-all", authUser, markAllAsRead);

export default router;