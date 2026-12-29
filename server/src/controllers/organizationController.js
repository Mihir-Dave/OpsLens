
import {
  createOrganization,
} from "../services/organizationService.js";

const registerOrganization = async (req, res, next) => {
  try {
    const result = await createOrganization(req.body);

    return res.status(201).json({
      success: true,
      message: "Organization created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export { registerOrganization };
