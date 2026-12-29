
import express from "express";

import {
  addEmployee,
  getUsers,
  getUser,
} from "../controllers/userController.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import tenantMiddleware from "../middleware/tenantMiddleware.js";
import validateMiddleware from "../middleware/validateMiddleware.js";

import {
  createEmployeeSchema,
} from "../validators/userValidator.js";

const router = express.Router();

// Authentication and organization checks
router.use(protect, tenantMiddleware);

// Admin creates an Employee
router.post(
  "/employees",
  authorizeRoles("ADMIN"),
  validateMiddleware(createEmployeeSchema),
  addEmployee
);

// Admin views all organization users
router.get(
  "/",
  authorizeRoles("ADMIN"),
  getUsers
);

// Admin views a particular organization user
router.get(
  "/:id",
  authorizeRoles("ADMIN"),
  getUser
);

export default router;
