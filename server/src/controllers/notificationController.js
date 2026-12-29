
import {
  getNotifications,
  markNotificationAsRead,
} from "../services/notificationService.js";

// Get logged-in user's notifications
const getMyNotifications = async (req, res, next) => {
  try {
    const notifications = await getNotifications(req.user.userId);

    res.status(200).json({
      success: true,
      message: "Notifications fetched successfully",
      data: notifications,
    });
  } catch (error) {
    next(error);
  }
};

// Mark notification as read
const markAsRead = async (req, res, next) => {
  try {
    const notification = await markNotificationAsRead(
      Number(req.params.id),
      req.user.userId
    );

    res.status(200).json({
      success: true,
      message: "Notification marked as read",
      data: notification,
    });
  } catch (error) {
    next(error);
  }
};

export { getMyNotifications, markAsRead };
