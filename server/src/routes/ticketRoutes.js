
import express from "express";

import {
  create,
  getAll,
  getOne,
  update,
  assign,
  remove,
} from "../controllers/ticketController.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import tenantMiddleware from "../middleware/tenantMiddleware.js";
import validateMiddleware from "../middleware/validateMiddleware.js";

import {
  createTicketSchema,
  updateTicketSchema,
  assignTicketSchema,
} from "../validators/ticketValidator.js";

const router = express.Router();

router.use(protect, tenantMiddleware);

// Create ticket
router.post(
  "/",
  authorizeRoles("ADMIN", "EMPLOYEE", "CUSTOMER"),
  validateMiddleware(createTicketSchema),
  create
);

// Get all visible tickets
router.get(
  "/",
  authorizeRoles("ADMIN", "EMPLOYEE", "CUSTOMER"),
  getAll
);

// Get ticket by ID
router.get(
  "/:id",
  authorizeRoles("ADMIN", "EMPLOYEE", "CUSTOMER"),
  getOne
);

// Update ticket
router.patch(
  "/:id",
  authorizeRoles("ADMIN", "EMPLOYEE"),
  validateMiddleware(updateTicketSchema),
  update
);

// Assign ticket
router.patch(
  "/:id/assign",
  authorizeRoles("ADMIN"),
  validateMiddleware(assignTicketSchema),
  assign
);

// Delete ticket
router.delete(
  "/:id",
  authorizeRoles("ADMIN"),
  remove
);

export default router;
