const router = require("express").Router();

const {
  evaluateAnswer,
  generateQuestions,
  generateFollowUp,
  evaluateInterview,
} = require("../controllers/ai.controller");

const {
  validateEvaluateAnswer,
  validateGenerateQuestions,
  validateGenerateFollowUp,
  validateEvaluateInterview
} = require("../middleware/validate.middleware");

router.post("/ai/evaluate-answer", validateEvaluateAnswer, evaluateAnswer);
router.post(
  "/ai/generate-questions",
  validateGenerateQuestions,
  generateQuestions,
);
router.post(
  "/ai/generate-follow-up",
  validateGenerateFollowUp,
  generateFollowUp,
);
router.post("/ai/evaluate-interview", validateEvaluateInterview, evaluateInterview);

module.exports = router;
