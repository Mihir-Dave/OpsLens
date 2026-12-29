
import jwt from "jsonwebtoken";

const generateToken = (userId, organizationId, role) => {
  return jwt.sign(
    {
      userId,
      organizationId,
      role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

export default generateToken;
