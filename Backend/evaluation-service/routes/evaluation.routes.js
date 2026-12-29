const express = require("express");
const router = express.Router();

const {
  startAttempt,
  getAttempts,
  getAttemptById,
  updateAttemptStatus,
} = require("../controllers/evaluation.controller");

const authMiddleware = require("../middleware/auth.middleware");
const authorization = require("../middleware/authorization");

// Start an interview attempt
router.post(
  "/evaluation",
  authMiddleware,
  authorization("ADMIN", "RECRUITER", "CANDIDATE"),
  startAttempt,
);

// Get all interview attempts
router.get(
  "/",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  getAttempts,
);

// Get an attempt by ID
router.get(
  "/evaluation/:id",
  authMiddleware,
  authorization("ADMIN", "RECRUITER", "CANDIDATE"),
  getAttemptById,
);

// Update attempt status
router.put(
  "/evaluation/:id/status",
  authMiddleware,
  authorization("ADMIN", "RECRUITER", "CANDIDATE"),
  updateAttemptStatus,
);

module.exports = router;
