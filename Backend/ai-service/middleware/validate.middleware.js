const validateEvaluateAnswer = (req, res, next) => {
  const { question, candidateAnswer, maxScore } = req.body;

  const errors = [];

  if (typeof question !== "string" || !question.trim()) {
    errors.push("Question is required and must be a string");
  }

  if (typeof candidateAnswer !== "string" || !candidateAnswer.trim()) {
    errors.push("Candidate answer is required and must be a string");
  }

  if (
    maxScore !== undefined &&
    (typeof maxScore !== "number" || maxScore <= 0)
  ) {
    errors.push("Max score must be a positive number");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};

const validateGenerateQuestions = (req, res, next) => {
  const {
    jobRole,
    experienceLevel,
    technology,
    numberOfQuestions,
    difficulty,
    topics,
  } = req.body;

  const errors = [];

  if (typeof jobRole !== "string" || !jobRole.trim()) {
    errors.push("Job role is required and must be a string");
  }

  if (typeof experienceLevel !== "string" || !experienceLevel.trim()) {
    errors.push("Experience level is required and must be a string");
  }

  if (typeof technology !== "string" || !technology.trim()) {
    errors.push("Technology is required and must be a string");
  }

  if (
    numberOfQuestions !== undefined &&
    (!Number.isInteger(numberOfQuestions) || numberOfQuestions <= 0)
  ) {
    errors.push("Number of questions must be a positive integer");
  }

  if (
    difficulty !== undefined &&
    (typeof difficulty !== "string" || !difficulty.trim())
  ) {
    errors.push("Difficulty must be a valid string");
  }

  if (topics !== undefined && !Array.isArray(topics)) {
    errors.push("Topics must be an array");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};

const validateGenerateFollowUp = (req, res, next) => {
  const {
    question,
    candidateAnswer,
    jobRole,
    experienceLevel,
    conversationHistory,
  } = req.body;

  const errors = [];

  if (typeof question !== "string" || !question.trim()) {
    errors.push("Question is required and must be a string");
  }

  if (typeof candidateAnswer !== "string" || !candidateAnswer.trim()) {
    errors.push("Candidate answer is required and must be a string");
  }

  if (typeof jobRole !== "string" || !jobRole.trim()) {
    errors.push("Job role is required and must be a string");
  }

  if (typeof experienceLevel !== "string" || !experienceLevel.trim()) {
    errors.push("Experience level is required and must be a string");
  }

  if (
    conversationHistory !== undefined &&
    !Array.isArray(conversationHistory)
  ) {
    errors.push("Conversation history must be an array");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};

const validateEvaluateInterview = (req, res, next) => {
  const { jobRole, experienceLevel, answers } = req.body;

  const errors = [];

  if (typeof jobRole !== "string" || !jobRole.trim()) {
    errors.push("Job role is required and must be a string");
  }

  if (typeof experienceLevel !== "string" || !experienceLevel.trim()) {
    errors.push("Experience level is required and must be a string");
  }

  if (!Array.isArray(answers) || answers.length === 0) {
    errors.push("Answers must be a non-empty array");
  } else {
    answers.forEach((answer, index) => {
      if (typeof answer.question !== "string" || !answer.question.trim()) {
        errors.push(`Answer ${index + 1}: question is required`);
      }

      if (
        typeof answer.candidateAnswer !== "string" ||
        !answer.candidateAnswer.trim()
      ) {
        errors.push(`Answer ${index + 1}: candidateAnswer is required`);
      }

      if (
        answer.answerScore !== undefined &&
        (typeof answer.answerScore !== "number" || answer.answerScore < 0)
      ) {
        errors.push(
          `Answer ${index + 1}: answerScore must be a non-negative number`,
        );
      }

      if (
        answer.maxScore !== undefined &&
        (typeof answer.maxScore !== "number" || answer.maxScore <= 0)
      ) {
        errors.push(`Answer ${index + 1}: maxScore must be a positive number`);
      }
    });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  next();
};

module.exports = {
  validateEvaluateAnswer,
  validateGenerateQuestions,
  validateGenerateFollowUp,
  validateEvaluateInterview,
};
