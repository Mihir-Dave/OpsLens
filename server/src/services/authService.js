
import bcrypt from "bcrypt";
import prisma from "../config/db.js";
import generateToken from "../utils/generateToken.js";

// Register a new customer
const registerUser = async (userData) => {
  const { name, email, password } = userData;

  // Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create customer without organization membership
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: "CUSTOMER",
      organizationId: null,
    },
  });

  // Generate JWT
  const token = generateToken(
    user.id,
    user.organizationId,
    user.role
  );

  // Remove password from response
  const { password: _, ...safeUser } = user;

  return {
    user: safeUser,
    token,
  };
};

// Login existing user
const loginUser = async (email, password) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken(
    user.id,
    user.organizationId,
    user.role
  );

  const { password: _, ...safeUser } = user;

  return {
    user: safeUser,
    token,
  };
};

export { registerUser, loginUser };
