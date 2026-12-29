const registerTenantValidator = (req, res, next) => {
  const { companyName, tenantCode, adminName, email, password } = req.body;

  if (!companyName || !tenantCode || !adminName || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  next();
};

module.exports = {
  registerTenantValidator,
};
