const express = require("express");
const router = express.Router();

const {
  createQuestion,
  getQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
} = require("../controllers/question.controller");

const authMiddleware = require("../middleware/auth.middleware");
const authorization = require("../middleware/authorization");

// Create Question
router.post(
  "/questions",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  createQuestion,
);

router.get(
  "/",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  getQuestions,
);

router.get(
  "/questions/:id",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  getQuestionById,
);

router.put(
  "/questions/:id",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  updateQuestion,
);

router.delete(
  "/questions/:id",
  authMiddleware,
  authorization("ADMIN", "RECRUITER"),
  deleteQuestion,
);

module.exports = router;
