
import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  assignTicket,
  deleteTicket,
} from "../services/ticketService.js";

// Create ticket
const create = async (req, res, next) => {
  try {
    const ticket = await createTicket(req.user, req.body);

    res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// Get all tickets
const getAll = async (req, res, next) => {
  try {
    const tickets = await getTickets(req.user);

    res.status(200).json({
      success: true,
      message: "Tickets fetched successfully",
      data: tickets,
    });
  } catch (error) {
    next(error);
  }
};

// Get ticket by ID
const getOne = async (req, res, next) => {
  try {
    const ticket = await getTicketById(
      Number(req.params.id),
      req.user
    );

    res.status(200).json({
      success: true,
      message: "Ticket fetched successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// Update ticket status and priority

const update = async (req, res, next) => {
  try {
    const ticket = await updateTicket(
      Number(req.params.id),
      req.user,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};


// Assign ticket to employee
const assign = async (req, res, next) => {
  try {
    const ticket = await assignTicket(
      Number(req.params.id),
      req.user.organizationId,
      req.body.employeeId
    );

    res.status(200).json({
      success: true,
      message: "Ticket assigned successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// Delete ticket
const remove = async (req, res, next) => {
  try {
    await deleteTicket(
      Number(req.params.id),
      req.user.organizationId
    );

    res.status(200).json({
      success: true,
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export {
  create,
  getAll,
  getOne,
  update,
  assign,
  remove,
};
