const authService = require("../services/auth.services");

const registerTenant = async (req, res, next) => {
  try {
    const tenant = await authService.registerTenant(req.body);

    return res.status(201).json({
      success: true,
      data: tenant,
    });
  } catch (error) {
    next(error);
  }
};

const adminSignup = async (req, res, next) => {
  try {
    const user = await authService.adminSignup(req.body);

    return res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const adminLogin = async (req, res, next) => {
  try {
    const data = await authService.adminLogin(req.body);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    data: req.user,
  });
};

const candidateSignup = async (req, res, next) => {
  try {
    const candidate = await authService.candidateSignup(req.body);

    return res.status(201).json({
      success: true,
      message: "Candidate registered successfully",
      data: candidate,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerTenant,
  adminSignup,
  adminLogin,
  getProfile,
  candidateSignup,
};
