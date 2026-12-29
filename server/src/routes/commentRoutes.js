
import express from "express";

import {
  createComment,
  fetchComments,
} from "../controllers/commentController.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import tenantMiddleware from "../middleware/tenantMiddleware.js";
import validateMiddleware from "../middleware/validateMiddleware.js";

import commentSchema from "../validators/commentValidator.js";

const router = express.Router();

router.use(protect, tenantMiddleware);

// Add comment to a ticket
router.post(
  "/:ticketId",
  authorizeRoles("ADMIN", "EMPLOYEE", "CUSTOMER"),
  validateMiddleware(commentSchema),
  createComment
);

// Get comments for a ticket
router.get(
  "/:ticketId",
  authorizeRoles("ADMIN", "EMPLOYEE", "CUSTOMER"),
  fetchComments
);

export default router;
