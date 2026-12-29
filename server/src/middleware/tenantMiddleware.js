
const tenantMiddleware = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  if (!req.user.organizationId) {
    return res.status(403).json({
      success: false,
      message: "You are not associated with an organization",
    });
  }

  // Use the organization from the verified JWT
  req.organizationId = req.user.organizationId;

  next();
};

export default tenantMiddleware;
