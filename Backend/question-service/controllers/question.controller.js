const questionService = require("../services/question.service");

// Create Question
const createQuestion = async (req, res, next) => {
  try {
    const question = await questionService.createQuestion(req.body);

    return res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: question,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Questions
const getQuestions = async (req, res, next) => {
  try {
    const questions = await questionService.getQuestions();

    return res.status(200).json({
      success: true,
      data: questions,
    });
  } catch (error) {
    next(error);
  }
};

// Get Question By ID
const getQuestionById = async (req, res, next) => {
  try {
    const question = await questionService.getQuestionById(req.params.id);

    return res.status(200).json({
      success: true,
      data: question,
    });
  } catch (error) {
    next(error);
  }
};

// Update Question
const updateQuestion = async (req, res, next) => {
  try {
    const question = await questionService.updateQuestion(
      req.params.id,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Question updated successfully",
      data: question,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Question
const deleteQuestion = async (req, res, next) => {
  try {
    const result = await questionService.deleteQuestion(req.params.id);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createQuestion,
  getQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
};
