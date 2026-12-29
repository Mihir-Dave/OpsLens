
import prisma from "../config/db.js";

// Create a notification
const createNotification = async (userId, message, ticketId = null) => {
  const notification = await prisma.notification.create({
    data: {
      userId,
      message,
      ticketId,
    },
  });

  return notification;
};

// Get notifications for a user
const getNotifications = async (userId) => {
  return await prisma.notification.findMany({
    where: {
      userId,
    },
    include: {
      ticket: {
        select: {
          id: true,
          title: true,
          status: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

// Mark a notification as read
const markNotificationAsRead = async (notificationId, userId) => {
  const notification = await prisma.notification.findFirst({
    where: {
      id: notificationId,
      userId,
    },
  });

  if (!notification) {
    throw new Error("Notification not found");
  }

  return await prisma.notification.update({
    where: {
      id: notificationId,
    },
    data: {
      isRead: true,
    },
  });
};

export {
  createNotification,
  getNotifications,
  markNotificationAsRead,
};
