import { createNotification } from "./notificationService.js";
import prisma from "../config/db.js";

// Create a new ticket
const createTicket = async (user, ticketData) => {
  if (!user.organizationId) {
    throw new Error("You must belong to an organization to create a ticket");
  }

  const { title, description, priority } = ticketData;

  const ticket = await prisma.ticket.create({
    data: {
      title,
      description,
      priority: priority || "MEDIUM",
      organizationId: user.organizationId,
      createdById: user.userId,
    },
    include: {
      createdBy: {
        select: { id: true, name: true, email: true },
      },
      assignedTo: {
        select: { id: true, name: true, email: true },
      },
    },
  });

  return ticket;
};

// Get tickets based on user role
const getTickets = async (user) => {
  const where = {
    organizationId: user.organizationId,
  };

  if (user.role === "CUSTOMER") {
    where.createdById = user.userId;
  } else if (user.role === "EMPLOYEE") {
    where.OR = [
      { assignedToId: user.userId },
      { createdById: user.userId },
    ];
  }

  return await prisma.ticket.findMany({
    where,
    include: {
      createdBy: {
        select: { id: true, name: true, email: true },
      },
      assignedTo: {
        select: { id: true, name: true, email: true },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

// Get a single ticket
const getTicketById = async (ticketId, user) => {
  const where = {
    id: ticketId,
    organizationId: user.organizationId,
  };

  if (user.role === "CUSTOMER") {
    where.createdById = user.userId;
  } else if (user.role === "EMPLOYEE") {
    where.OR = [
      { assignedToId: user.userId },
      { createdById: user.userId },
    ];
  }

  const ticket = await prisma.ticket.findFirst({
    where,
    include: {
      createdBy: {
        select: { id: true, name: true, email: true },
      },
      assignedTo: {
        select: { id: true, name: true, email: true },
      },
      comments: true,
    },
  });

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;
};

// Update ticket status and priority

const updateTicket = async (ticketId, user, updateData) => {
  const where = {
    id: ticketId,
    organizationId: user.organizationId,
  };

  // Employees can update only tickets assigned to them
  if (user.role === "EMPLOYEE") {
    where.assignedToId = user.userId;
  }

  const existingTicket = await prisma.ticket.findFirst({
    where,
  });

  if (!existingTicket) {
    throw new Error("Ticket not found or you are not authorized");
  }

  const updatedTicket = await prisma.ticket.update({
    where: {
      id: ticketId,
    },
    data: updateData,
  });

  return updatedTicket;
};


// Assign ticket to an employee

const assignTicket = async (ticketId, organizationId, employeeId) => {
  const employee = await prisma.user.findFirst({
    where: {
      id: employeeId,
      organizationId,
      role: "EMPLOYEE",
    },
  });

  if (!employee) {
    throw new Error("Employee not found in your organization");
  }

  const ticket = await prisma.ticket.findFirst({
    where: {
      id: ticketId,
      organizationId,
    },
  });

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  const updatedTicket = await prisma.ticket.update({
    where: { id: ticketId },
    data: {
      assignedToId: employeeId,
    },
  });

  await createNotification(
    employeeId,
    `A new ticket has been assigned to you: ${ticket.title}`,
    ticketId
  );

  return updatedTicket;
};


// Delete ticket
const deleteTicket = async (ticketId, organizationId) => {
  const ticket = await prisma.ticket.findFirst({
    where: {
      id: ticketId,
      organizationId,
    },
  });

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return await prisma.ticket.delete({
    where: { id: ticketId },
  });
};

export {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  assignTicket,
  deleteTicket,
};
