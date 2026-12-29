const Answer = require("../models/answer.model");
const Attempt = require("../models/evaluation.model");
const Question = require("../models/question.model");

const createError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// Submit an answer
const submitAnswer = async ({
  attemptId,
  candidateId,
  questionId,
  answerText,
}) => {
  if (!attemptId || !candidateId || !questionId || !answerText?.trim()) {
    throw createError(
      "Attempt ID, question ID, and answer text are required",
      400,
    );
  }

  const attempt = await Attempt.findOne({
    where: {
      id: attemptId,
      candidate_id: candidateId,
    },
  });

  if (!attempt) {
    throw createError("Interview attempt not found", 404);
  }

  if (attempt.status !== "IN_PROGRESS") {
    throw createError(
      "Answers can only be submitted for an in-progress attempt",
      400,
    );
  }

  const question = await Question.findOne({
    where: {
      id: questionId,
      interview_id: attempt.interview_id,
    },
  });

  if (!question) {
    throw createError("Question does not belong to this interview", 400);
  }

  const existingAnswer = await Answer.findOne({
    where: {
      attempt_id: attemptId,
      question_id: questionId,
    },
  });

  if (existingAnswer) {
    throw createError(
      "An answer already exists for this question. Use the update API.",
      409,
    );
  }

  return Answer.create({
    attempt_id: attemptId,
    candidate_id: candidateId,
    question_id: questionId,
    answer_text: answerText.trim(),
  });
};

// Get all answers for an attempt
const getAnswersByAttempt = async (attemptId, candidateId) => {
  const attempt = await Attempt.findOne({
    where: {
      id: attemptId,
      candidate_id: candidateId,
    },
  });

  if (!attempt) {
    throw createError("Interview attempt not found", 404);
  }

  return Answer.findAll({
    where: {
      attempt_id: attemptId,
      candidate_id: candidateId,
    },
    order: [["id", "ASC"]],
  });
};

// Get one answer by ID
const getAnswerById = async (id, candidateId) => {
  const answer = await Answer.findOne({
    where: {
      id,
      candidate_id: candidateId,
    },
  });

  if (!answer) {
    throw createError("Answer not found", 404);
  }

  return answer;
};

// Update an existing answer
const updateAnswer = async (id, candidateId, answerText) => {
  if (!answerText?.trim()) {
    throw createError("Answer text is required", 400);
  }

  const answer = await Answer.findOne({
    where: {
      id,
      candidate_id: candidateId,
    },
  });

  if (!answer) {
    throw createError("Answer not found", 404);
  }

  const attempt = await Attempt.findOne({
    where: {
      id: answer.attempt_id,
      candidate_id: candidateId,
    },
  });

  if (!attempt) {
    throw createError("Interview attempt not found", 404);
  }

  if (attempt.status !== "IN_PROGRESS") {
    throw createError(
      "Answers can only be updated for an in-progress attempt",
      400,
    );
  }

  answer.answer_text = answerText.trim();
  await answer.save();

  return answer;
};

module.exports = {
  submitAnswer,
  getAnswersByAttempt,
  getAnswerById,
  updateAnswer,
};
