const ollamaRequest = require("../utils/ollama-request.util");

const generateFollowUp = async ({
  question,
  candidateAnswer,
  jobRole,
  experienceLevel,
  conversationHistory = [],
}) => {
  const prompt = `
You are an expert technical interviewer conducting an adaptive interview.

Job Role: ${jobRole}
Experience Level: ${experienceLevel}

Previous Question:
${question}

Candidate Answer:
${candidateAnswer}

Previous Conversation:
${JSON.stringify(conversationHistory, null, 2)}

Instructions:
1. Analyze the candidate's answer.
2. Identify gaps, unclear concepts, or interesting points.
3. Generate exactly one relevant follow-up question.
4. The question should be based on the candidate's answer.
5. Do not repeat the previous question.
6. Match the candidate's experience level.
7. Keep the question clear and interview-ready.

Return ONLY valid JSON in this format:

{
  "followUpQuestion": "Follow-up question",
  "reason": "Why this follow-up question is being asked",
  "topic": "Topic name",
  "difficulty": "MEDIUM"
}
`;

  try {
    const content = await ollamaRequest([
      {
        role: "system",
        content:
          "You are a professional technical interviewer who generates adaptive follow-up questions based on candidate answers. Return only valid JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ]);

    const parsedResponse = JSON.parse(content);

    if (
      !parsedResponse ||
      typeof parsedResponse.followUpQuestion !== "string" ||
      !parsedResponse.followUpQuestion.trim()
    ) {
      const error = new Error("Invalid follow-up response from AI");
      error.status = 502;
      throw error;
    }

    return {
      followUpQuestion: parsedResponse.followUpQuestion,
      reason: parsedResponse.reason || "",
      topic: parsedResponse.topic || "",
      difficulty: parsedResponse.difficulty || "MEDIUM",
    };
  } catch (error) {
    console.error("Follow-up Generation Error:", error.message);

    if (error.status) {
      throw error;
    }

    const serviceError = new Error("Unable to generate follow-up question");
    serviceError.status = 502;

    throw serviceError;
  }
};

module.exports = {
  generateFollowUp,
};
