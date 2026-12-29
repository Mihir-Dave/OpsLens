
import Joi from "joi";

const organizationSchema = Joi.object({
  name: Joi.string().min(2).max(150).required(),

  email: Joi.string().email().required(),

  adminName: Joi.string().min(2).max(100).required(),

  adminEmail: Joi.string().email().required(),

  adminPassword: Joi.string().min(8).required(),
});

export default organizationSchema;
