import express from "express";

import {
  registerOrganization,
} from "../controllers/organizationController.js";

import validateMiddleware from "../middleware/validateMiddleware.js";
import organizationSchema from "../validators/organizationValidator.js";

const router = express.Router();

// Create organization with validation
router.post(
  "/register",
  validateMiddleware(organizationSchema),
  registerOrganization
);

export default router;