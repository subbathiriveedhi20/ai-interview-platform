const answerService = require("../services/answer.service");

// Submit an answer
const submitAnswer = async (req, res, next) => {
  try {
    const answer = await answerService.submitAnswer({
      attemptId: req.params.attemptId,
      candidateId: req.user.userId,
      questionId: req.body.questionId,
      answerText: req.body.answerText,
    });

    return res.status(201).json({
      success: true,
      message: "Answer submitted successfully",
      data: answer,
    });
  } catch (error) {
    next(error);
  }
};

// Get all answers for an attempt
const getAnswersByAttempt = async (req, res, next) => {
  try {
    const answers = await answerService.getAnswersByAttempt(
      req.params.attemptId,
      req.user.userId,
    );

    return res.status(200).json({
      success: true,
      data: answers,
    });
  } catch (error) {
    next(error);
  }
};

// Get one answer by ID
const getAnswerById = async (req, res, next) => {
  try {
    const answer = await answerService.getAnswerById(
      req.params.id,
      req.user.userId,
    );

    return res.status(200).json({
      success: true,
      data: answer,
    });
  } catch (error) {
    next(error);
  }
};

// Update an existing answer
const updateAnswer = async (req, res, next) => {
  try {
    const answer = await answerService.updateAnswer(
      req.params.id,
      req.user.userId,
      req.body.answerText,
    );

    return res.status(200).json({
      success: true,
      message: "Answer updated successfully",
      data: answer,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitAnswer,
  getAnswersByAttempt,
  getAnswerById,
  updateAnswer,
};
