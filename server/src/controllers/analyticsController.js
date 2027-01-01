import { getDashboardAnalytics } from "../services/analyticsService.js";

export const getAnalyticsDashboard = async (req, res) => {
    try {
        const organizationId = req.user.organizationId;

        const analytics = await getDashboardAnalytics(organizationId);

        return res.status(200).json({
            success: true,
            data: analytics
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};