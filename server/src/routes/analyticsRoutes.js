import express from "express";
import { getAnalyticsDashboard } from "../controllers/analyticsController.js";
import protect from "../middleware/authMiddleware.js";
import tenantMiddleware from "../middleware/tenantMiddleware.js";

const router = express.Router();

router.get(
    "/dashboard",
    protect,
    tenantMiddleware,
    getAnalyticsDashboard
);

export default router;