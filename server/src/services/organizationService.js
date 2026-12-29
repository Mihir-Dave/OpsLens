
import prisma from "../config/db.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";

// Create organization and its first Admin
const createOrganization = async (organizationData) => {
  const {
    name,
    email,
    adminName,
    adminEmail,
    adminPassword,
  } = organizationData;

  // Check if organization email already exists
  const existingOrganization = await prisma.organization.findUnique({
    where: { email },
  });

  if (existingOrganization) {
    throw new Error("Organization email is already registered");
  }

  // Check if admin email already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    throw new Error("Admin email is already registered");
  }

  // Hash admin password
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  // Create organization and admin together
  const organization = await prisma.organization.create({
    data: {
      name,
      email,
      users: {
        create: {
          name: adminName,
          email: adminEmail,
          password: hashedPassword,
          role: "ADMIN",
        },
      },
    },
    include: {
      users: true,
    },
  });

  const admin = organization.users[0];

  // Generate JWT for admin
  const token = generateToken(
    admin.id,
    organization.id,
    admin.role
  );

  // Remove password from response
  const { password: _, ...safeAdmin } = admin;

  return {
    organization: {
      id: organization.id,
      name: organization.name,
      email: organization.email,
    },
    admin: safeAdmin,
    token,
  };
};

export { createOrganization };
