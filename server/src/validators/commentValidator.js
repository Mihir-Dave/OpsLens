
import Joi from "joi";

const commentSchema = Joi.object({
  content: Joi.string()
    .min(2)
    .max(2000)
    .required(),
});

export default commentSchema;
