
import Joi from "joi";

// Customer registration validation
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(8).required(),

  organizationId: Joi.number()
    .integer()
    .positive()
    .allow(null),
});

// Login validation
const loginSchema = Joi.object({
  email: Joi.string().email().required(),

  password: Joi.string().required(),
});

export { registerSchema, loginSchema };
