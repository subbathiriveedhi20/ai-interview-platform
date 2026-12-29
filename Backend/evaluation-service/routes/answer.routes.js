const express = require("express");
const router = express.Router();

const {
  submitAnswer,
  getAnswersByAttempt,
  getAnswerById,
  updateAnswer,
} = require("../controllers/answer.controller");

const authMiddleware = require("../middleware/auth.middleware");
const authorization = require("../middleware/authorization");

// Submit an answer
router.post("/answers/attempts/:attemptId", authMiddleware, submitAnswer);

// Get all answers for an attempt
router.get("/answers/attempts/:attemptId", authMiddleware, getAnswersByAttempt);

// Get a single answer by ID
router.get("/answers/:id", authMiddleware, getAnswerById);

// Update an answer
router.put("/answers/attempts/update/:id", authMiddleware, updateAnswer);

module.exports = router;
