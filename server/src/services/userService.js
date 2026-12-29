
import bcrypt from "bcrypt";
import prisma from "../config/db.js";

// Create an Employee inside Admin's organization
const createEmployee = async (adminOrganizationId, userData) => {
  const { name, email, password } = userData;

  // Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("Email is already registered");
  }

  // Hash employee password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create employee
  const employee = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: "EMPLOYEE",
      organizationId: adminOrganizationId,
    },
  });

  // Remove password from response
  const { password: _, ...safeEmployee } = employee;

  return safeEmployee;
};

// Get all users of Admin's organization
const getOrganizationUsers = async (organizationId) => {
  const users = await prisma.user.findMany({
    where: {
      organizationId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      organizationId: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return users;
};

// Get one user by ID within the organization
const getUserById = async (userId, organizationId) => {
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      organizationId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      organizationId: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new Error("User not found in this organization");
  }

  return user;
};

export {
  createEmployee,
  getOrganizationUsers,
  getUserById,
};
