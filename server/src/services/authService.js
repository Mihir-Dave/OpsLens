
import bcrypt from "bcrypt";
import prisma from "../config/db.js";
import generateToken from "../utils/generateToken.js";

// Register a new customer
const registerUser = async (userData) => {
  const { name, email, password, organizationId } = userData;

  // Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("Email is already registered");
  }

  // Verify organization if an ID is provided
  if (organizationId) {
    const organization = await prisma.organization.findUnique({
      where: { id: organizationId },
    });

    if (!organization) {
      throw new Error("Organization not found");
    }
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create customer account
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: "CUSTOMER",
      organizationId: organizationId || null,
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
    throw new Error("Invalid email or password");
  }

  // Verify password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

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

export { registerUser, loginUser };
