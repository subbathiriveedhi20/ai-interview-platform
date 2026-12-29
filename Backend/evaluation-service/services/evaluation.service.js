const Attempt = require("../models/evaluation.model");
const Interview = require("../models/interview.model");

const startAttempt = async (payload) => {
  const { interviewId, candidateId } = payload;

  if (!interviewId || !candidateId) {
    const error = new Error("Interview ID and candidate ID are required");
    error.status = 400;
    throw error;
  }

  const interview = await Interview.findByPk(interviewId);

  if (!interview) {
    const error = new Error("Interview not found");
    error.status = 404;
    throw error;
  }

  const attempt = await Attempt.create({
    interview_id: interviewId,
    candidate_id: candidateId,
    status: "IN_PROGRESS",
    started_at: new Date(),
  });

  return attempt;
};

const getAttempts = async () => {
  return await Attempt.findAll({
    order: [["id", "DESC"]],
  });
};

const getAttemptById = async (id) => {
  const attempt = await Attempt.findByPk(id);

  if (!attempt) {
    const error = new Error("Interview attempt not found");
    error.status = 404;
    throw error;
  }

  return attempt;
};

const updateAttemptStatus = async (id, status) => {
  const allowedStatuses = ["IN_PROGRESS", "COMPLETED", "CANCELLED"];

  if (!allowedStatuses.includes(status)) {
    const error = new Error("Invalid interview attempt status");
    error.status = 400;
    throw error;
  }

  const attempt = await Attempt.findByPk(id);

  if (!attempt) {
    const error = new Error("Interview attempt not found");
    error.status = 404;
    throw error;
  }

  attempt.status = status;

  if (status === "COMPLETED" || status === "CANCELLED") {
    attempt.completed_at = new Date();
  }

  await attempt.save();

  return attempt;
};

module.exports = {
  startAttempt,
  getAttempts,
  getAttemptById,
  updateAttemptStatus,
};
