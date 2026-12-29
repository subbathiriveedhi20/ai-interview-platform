const ollamaRequest = require("../utils/ollama-request.util");

const { buildEvaluationPrompt } = require("../utils/prompt.util");
const { parseEvaluationResponse } = require("../utils/response-parser.util");

const evaluateAnswer = async ({
  question,
  candidateAnswer,
  expectedAnswer,
  maxScore = 10,
}) => {
  try {
    const prompt = buildEvaluationPrompt({
      question,
      candidateAnswer,
      expectedAnswer,
      maxScore,
    });

    const content = await ollamaRequest([
      {
        role: "system",
        content:
          "You are a fair and professional technical interviewer. Evaluate answers objectively and return only valid JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ]);

    const evaluation = parseEvaluationResponse(content, maxScore);

    return evaluation;
  } catch (error) {
    console.error("AI Evaluation Service Error:", error.message);

    if (error.status) {
      throw error;
    }

    const serviceError = new Error("Unable to communicate with Ollama");
    serviceError.status = 503;

    throw serviceError;
  }
};

module.exports = {
  evaluateAnswer,
};
