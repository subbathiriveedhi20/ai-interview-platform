const parseEvaluationResponse = (content, maxScore = 10) => {
  try {
    const parsedResponse =
      typeof content === "string" ? JSON.parse(content) : content;

    if (typeof parsedResponse.score !== "number") {
      throw new Error("Score must be a number");
    }

    if (
      parsedResponse.score < 0 ||
      parsedResponse.score > maxScore
    ) {
      throw new Error(`Score must be between 0 and ${maxScore}`);
    }

    if (typeof parsedResponse.feedback !== "string") {
      throw new Error("Feedback must be a string");
    }

    if (!Array.isArray(parsedResponse.strengths)) {
      throw new Error("Strengths must be an array");
    }

    if (!Array.isArray(parsedResponse.improvements)) {
      throw new Error("Improvements must be an array");
    }

    return {
      score: parsedResponse.score,
      maxScore,
      feedback: parsedResponse.feedback,
      strengths: parsedResponse.strengths,
      improvements: parsedResponse.improvements,
    };
  } catch (error) {
    const parserError = new Error(
      `Failed to parse AI evaluation response: ${error.message}`
    );

    parserError.status = 502;

    throw parserError;
  }
};

module.exports = {
  parseEvaluationResponse,
};