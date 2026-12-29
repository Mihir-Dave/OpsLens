
import Joi from "joi";

const createTicketSchema = Joi.object({
  title: Joi.string().min(3).max(150).required(),

  description: Joi.string().min(10).required(),

  priority: Joi.string()
    .valid("LOW", "MEDIUM", "HIGH", "URGENT")
    .default("MEDIUM"),
});

const updateTicketSchema = Joi.object({
  status: Joi.string()
    .valid("OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"),

  priority: Joi.string()
    .valid("LOW", "MEDIUM", "HIGH", "URGENT"),
}).min(1);

const assignTicketSchema = Joi.object({
  employeeId: Joi.number().integer().positive().required(),
});

export {
  createTicketSchema,
  updateTicketSchema,
  assignTicketSchema,
};
