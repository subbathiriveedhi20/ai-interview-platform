const ollamaRequest = require("../utils/ollama-request.util");

const evaluateInterview = async ({ jobRole, experienceLevel, answers }) => {
  const prompt = `
You are a senior technical interviewer evaluating a candidate's overall interview performance.

Job Role: ${jobRole}
Experience Level: ${experienceLevel}

Candidate Answers:
${JSON.stringify(answers, null, 2)}

Evaluate the candidate based on:
1. Technical knowledge
2. Accuracy of answers
3. Depth of understanding
4. Problem-solving ability
5. Communication and clarity

Instructions:
1. Evaluate the candidate objectively.
2. Consider the job role and experience level.
3. Do not unfairly penalize short answers if they are technically correct.
4. Identify strengths and weaknesses.
5. Provide actionable recommendations.
6. Provide an overall score between 0 and 100.
7. Determine the final result:
   - PASS: Strong performance.
   - NEEDS_IMPROVEMENT: Moderate performance.
   - FAIL: Poor performance.

Return ONLY valid JSON in this format:

{
  "overallScore": 75,
  "summary": "Overall interview summary",
  "technicalAssessment": "Technical assessment",
  "communicationAssessment": "Communication assessment",
  "strengths": ["Strength 1", "Strength 2"],
  "weaknesses": ["Weakness 1", "Weakness 2"],
  "recommendations": ["Recommendation 1", "Recommendation 2"],
  "result": "PASS"
}

The result must be one of PASS, NEEDS_IMPROVEMENT, or FAIL.
`;

  try {
    const content = await ollamaRequest([
      {
        role: "system",
        content:
          "You are a fair and professional technical interviewer. Evaluate overall interview performance objectively and return only valid JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ]);

    const parsedResponse = JSON.parse(content);

    if (
      typeof parsedResponse.overallScore !== "number" ||
      parsedResponse.overallScore < 0 ||
      parsedResponse.overallScore > 100
    ) {
      const error = new Error("Invalid overall score returned by AI");
      error.status = 502;
      throw error;
    }

    if (
      typeof parsedResponse.summary !== "string" ||
      typeof parsedResponse.technicalAssessment !== "string" ||
      typeof parsedResponse.communicationAssessment !== "string"
    ) {
      const error = new Error("Invalid interview evaluation response");
      error.status = 502;
      throw error;
    }

    if (
      !Array.isArray(parsedResponse.strengths) ||
      !Array.isArray(parsedResponse.weaknesses) ||
      !Array.isArray(parsedResponse.recommendations)
    ) {
      const error = new Error("Invalid evaluation arrays returned by AI");
      error.status = 502;
      throw error;
    }

    const validResults = ["PASS", "NEEDS_IMPROVEMENT", "FAIL"];

    if (!validResults.includes(parsedResponse.result)) {
      const error = new Error("Invalid interview evaluation result");
      error.status = 502;
      throw error;
    }

    return {
      overallScore: parsedResponse.overallScore,
      summary: parsedResponse.summary,
      technicalAssessment: parsedResponse.technicalAssessment,
      communicationAssessment: parsedResponse.communicationAssessment,
      strengths: parsedResponse.strengths,
      weaknesses: parsedResponse.weaknesses,
      recommendations: parsedResponse.recommendations,
      result: parsedResponse.result,
    };
  } catch (error) {
    console.error("Interview Evaluation Error:", error.message);

    if (error.status) {
      throw error;
    }

    const serviceError = new Error("Unable to evaluate interview performance");

    serviceError.status = 502;
    throw serviceError;
  }
};

module.exports = {
  evaluateInterview,
};
