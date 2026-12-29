const aiService = require("../services/ai.service");
const questionGenerationService = require("../services/question-generation.service");
const followUpService = require("../services/follow-up.service");
const interviewEvaluationService = require("../services/interview-evaluation.service");

const evaluateAnswer = async (req, res, next) => {
  try {
    const { question, candidateAnswer, expectedAnswer, maxScore } = req.body;

    if (!question || !candidateAnswer) {
      return res.status(400).json({
        success: false,
        message: "Question and candidate answer are required",
      });
    }

    const evaluation = await aiService.evaluateAnswer({
      question,
      candidateAnswer,
      expectedAnswer,
      maxScore: maxScore || 10,
    });

    return res.status(200).json({
      success: true,
      message: "Answer evaluated successfully",
      data: evaluation,
    });
  } catch (error) {
    next(error);
  }
};

const generateQuestions = async (req, res, next) => {
  try {
    const {
      jobRole,
      experienceLevel,
      technology,
      numberOfQuestions,
      difficulty,
      topics,
    } = req.body;

    if (!jobRole || !experienceLevel || !technology) {
      return res.status(400).json({
        success: false,
        message: "Job role, experience level and technology are required",
      });
    }

    const questions = await questionGenerationService.generateQuestions({
      jobRole,
      experienceLevel,
      technology,
      numberOfQuestions: numberOfQuestions || 5,
      difficulty: difficulty || "MIXED",
      topics: topics || [],
    });

    return res.status(200).json({
      success: true,
      message: "Questions generated successfully",
      data: {
        questions,
      },
    });
  } catch (error) {
    next(error);
  }
};

const generateFollowUp = async (req, res, next) => {
  try {
    const {
      question,
      candidateAnswer,
      jobRole,
      experienceLevel,
      conversationHistory,
    } = req.body;

    if (!question || !candidateAnswer || !jobRole || !experienceLevel) {
      return res.status(400).json({
        success: false,
        message:
          "Question, candidate answer, job role and experience level are required",
      });
    }

    const followUp = await followUpService.generateFollowUp({
      question,
      candidateAnswer,
      jobRole,
      experienceLevel,
      conversationHistory: conversationHistory || [],
    });

    return res.status(200).json({
      success: true,
      message: "Follow-up question generated successfully",
      data: followUp,
    });
  } catch (error) {
    next(error);
  }
};

const evaluateInterview = async (req, res, next) => {
  try {
    const { jobRole, experienceLevel, answers } = req.body;

    if (!jobRole || !experienceLevel || !answers) {
      return res.status(400).json({
        success: false,
        message: "Job role, experience level and answers are required",
      });
    }

    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Answers must be a non-empty array",
      });
    }

    const evaluation = await interviewEvaluationService.evaluateInterview({
      jobRole,
      experienceLevel,
      answers,
    });

    return res.status(200).json({
      success: true,
      message: "Interview evaluated successfully",
      data: evaluation,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  evaluateAnswer,
  generateQuestions,
  generateFollowUp,
  evaluateInterview,
};
