import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

import organizationRoutes from "./routes/organizationRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import ticketRoutes from "./routes/ticketRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";

import analyticsRoutes from "./routes/analyticsRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to OpsLens API",
    });
});

// Authentication
app.use("/api/auth", authRoutes);

// Organization
app.use("/api/organizations", organizationRoutes);

// Users
app.use("/api/users", userRoutes);

// Tickets
app.use("/api/tickets", ticketRoutes);

// Comments
app.use("/api/comments", commentRoutes);

// Notifications
app.use("/api/notifications", notificationRoutes);

// Analytics
app.use("/api/analytics", analyticsRoutes);

// Error middleware must be last
app.use(errorMiddleware);

export default app;