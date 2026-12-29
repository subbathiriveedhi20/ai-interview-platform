const Interview = require("../models/interview.model");

const createInterview = async (payload) => {
  const interview = await Interview.create({
    title: payload.title,
    job_role: payload.job_role,
    experience: payload.experience,
    description: payload.description,
    duration: payload.duration,
    status: payload.status || "DRAFT",
  });

  console.log("1", interview);

  return interview;
};

const getInterviews = async () => {
  const interviews = await Interview.findAll({
    order: [["createdAt", "DESC"]],
  });

  return interviews;
};

const getInterviewById = async (id) => {
  const interview = await Interview.findByPk(id);

  if (!interview) {
    throw new Error("Interview not found");
  }

  return interview;
};

const updateInterview = async (id, payload) => {
  const interview = await Interview.findByPk(id);

  if (!interview) {
    throw new Error("Interview not found");
  }

  await interview.update({
    title: payload.title,
    job_role: payload.jobRole,
    experience: payload.experienceLevel,
    description: payload.description,
    duration: payload.duration,
    status: payload.status,
  });

  return interview;
};

const deleteInterview = async (id) => {
  const interview = await Interview.findByPk(id);

  if (!interview) {
    throw new Error("Interview not found");
  }

  await interview.destroy();

  return {
    message: "Interview deleted successfully",
  };
};

module.exports = {
  createInterview,
  getInterviews,
  getInterviewById,
  updateInterview,
  deleteInterview,
};
