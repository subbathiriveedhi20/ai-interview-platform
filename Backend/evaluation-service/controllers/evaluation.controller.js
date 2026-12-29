const attemptService = require("../services/evaluation.service");

const startAttempt = async (req, res, next) => {
  try {
    const attempt = await attemptService.startAttempt({
      ...req.body,
      candidateId: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Interview attempt started successfully",
      data: attempt,
    });
  } catch (error) {
    next(error);
  }
};

const getAttempts = async (req, res, next) => {
  try {
    const attempts = await attemptService.getAttempts();

    return res.status(200).json({
      success: true,
      data: attempts,
    });
  } catch (error) {
    next(error);
  }
};

const getAttemptById = async (req, res, next) => {
  try {
    const attempt = await attemptService.getAttemptById(req.params.id);

    return res.status(200).json({
      success: true,
      data: attempt,
    });
  } catch (error) {
    next(error);
  }
};

const updateAttemptStatus = async (req, res, next) => {
  try {
    const attempt = await attemptService.updateAttemptStatus(
      req.params.id,
      req.body.status,
    );

    return res.status(200).json({
      success: true,
      message: "Interview attempt status updated successfully",
      data: attempt,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  startAttempt,
  getAttempts,
  getAttemptById,
  updateAttemptStatus,
};
