const express = require("express");

const router = express.Router();

const {
  createInterview,
  getInterviews,
  getInterviewById,
  updateInterview,
  deleteInterview,
} = require("../controllers/interview.controller");

const authMiddleware = require("../middleware/auth.middleware");
const authorization = require("../middleware/authorization");

router.post(
  "/interview/create",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  createInterview,
);

router.get(
  "/interview/list",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  getInterviews,
);

router.get(
  "/interview/:id",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  getInterviewById,
);

router.put(
  "/interview-update/:id",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  updateInterview,
);

router.delete(
  "/interview-delete/:id",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  deleteInterview,
);

module.exports = router;
