const Question = require("../models/question.model");
const Interview = require("../models/interview.model");

// Create Question
const createQuestion = async (payload) => {
  const interview = await Interview.findByPk(payload.interviewId);

  if (!interview) {
    throw new Error("Interview not found");
  }

  const question = await Question.create({
    interview_id: payload.interviewId,
    question: payload.question,
    question_type: payload.questionType,
    difficulty: payload.difficulty,
    expected_answer: payload.expectedAnswer,
    points: payload.points ?? 10,
    question_order: payload.questionOrder,
  });

  return question;
};

// Get All Questions
const getQuestions = async () => {
  return Question.findAll({
    order: [["id", "DESC"]],
  });
};

// Get Question By ID
const getQuestionById = async (id) => {
  const question = await Question.findByPk(id);

  if (!question) {
    throw new Error("Question not found");
  }

  return question;
};

// Update Question
const updateQuestion = async (id, payload) => {
  const question = await Question.findByPk(id);

  if (!question) {
    throw new Error("Question not found");
  }

  // If interviewId is being changed, validate the new interview
  if (payload.interviewId) {
    const interview = await Interview.findByPk(payload.interviewId);

    if (!interview) {
      throw new Error("Interview not found");
    }

    question.interview_id = payload.interviewId;
  }

  if (payload.question !== undefined) {
    question.question = payload.question;
  }

  if (payload.questionType !== undefined) {
    question.question_type = payload.questionType;
  }

  if (payload.difficulty !== undefined) {
    question.difficulty = payload.difficulty;
  }

  if (payload.expectedAnswer !== undefined) {
    question.expected_answer = payload.expectedAnswer;
  }

  if (payload.points !== undefined) {
    question.points = payload.points;
  }

  if (payload.questionOrder !== undefined) {
    question.question_order = payload.questionOrder;
  }

  await question.save();

  return question;
};

// Delete Question
const deleteQuestion = async (id) => {
  const question = await Question.findByPk(id);

  if (!question) {
    throw new Error("Question not found");
  }

  await question.destroy();

  return {
    message: "Question deleted successfully",
  };
};

module.exports = {
  createQuestion,
  getQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
};
