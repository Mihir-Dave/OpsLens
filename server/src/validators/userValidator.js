
import Joi from "joi";

const createEmployeeSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(8).required(),
});

export { createEmployeeSchema };
