
import {
  createEmployee,
  getOrganizationUsers,
  getUserById,
} from "../services/userService.js";

// Create employee
const addEmployee = async (req, res, next) => {
  try {
    const employee = await createEmployee(
      req.user.organizationId,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// Get all organization users
const getUsers = async (req, res, next) => {
  try {
    const users = await getOrganizationUsers(
      req.user.organizationId
    );

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// Get user by ID
const getUser = async (req, res, next) => {
  try {
    const user = await getUserById(
      Number(req.params.id),
      req.user.organizationId
    );

    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export {
  addEmployee,
  getUsers,
  getUser,
};
