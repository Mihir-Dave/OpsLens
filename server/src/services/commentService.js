
import prisma from "../config/db.js";

// Add comment to a ticket
const addComment = async (ticketId, user, content) => {
  const where = {
    id: ticketId,
    organizationId: user.organizationId,
  };

  // Customers can comment only on their own tickets
  if (user.role === "CUSTOMER") {
    where.createdById = user.userId;
  }

  // Employees can comment only on tickets assigned to them
  if (user.role === "EMPLOYEE") {
    where.OR = [
      { assignedToId: user.userId },
      { createdById: user.userId },
    ];
  }

  const ticket = await prisma.ticket.findFirst({
    where,
  });

  if (!ticket) {
    throw new Error("Ticket not found or you are not authorized");
  }

  const comment = await prisma.comment.create({
    data: {
      content,
      ticketId,
      userId: user.userId,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          role: true,
        },
      },
    },
  });

  return comment;
};

// Get comments for a ticket
const getComments = async (ticketId, user) => {
  const where = {
    id: ticketId,
    organizationId: user.organizationId,
  };

  if (user.role === "CUSTOMER") {
    where.createdById = user.userId;
  }

  if (user.role === "EMPLOYEE") {
    where.OR = [
      { assignedToId: user.userId },
      { createdById: user.userId },
    ];
  }

  const ticket = await prisma.ticket.findFirst({
    where,
  });

  if (!ticket) {
    throw new Error("Ticket not found or you are not authorized");
  }

  return await prisma.comment.findMany({
    where: {
      ticketId,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          role: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });
};

export { addComment, getComments };
