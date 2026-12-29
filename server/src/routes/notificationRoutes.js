
import express from "express";

import {
  getMyNotifications,
  markAsRead,
} from "../controllers/notificationController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All notification routes require authentication
router.use(protect);

// Get logged-in user's notifications
router.get("/", getMyNotifications);

// Mark notification as read
router.patch("/:id/read", markAsRead);

export default router;
