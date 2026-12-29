const express = require("express");

const router = express.Router();

const {
  registerTenant,
  adminSignup,
  adminLogin,
  getProfile,
  candidateSignup,
} = require("../../controllers/auth.controller");

const authMiddleware = require("../../middleware/auth.middleware");
const { registerTenantValidator } = require("../../validators/auth.validators");

router.route("/tenant/register-tenant").post(registerTenant);
router.route("/tenant/admin-signup").post(adminSignup);
router.post("/tenant/admin-login", adminLogin);
router.get("/tenant/profile", authMiddleware, getProfile);
router.post("/candidate-signup", candidateSignup);

module.exports = router;
