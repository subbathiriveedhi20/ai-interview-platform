const buildEvaluationPrompt = ({
  question,
  candidateAnswer,
  expectedAnswer,
  maxScore = 10,
}) => {
  return `
You are an experienced technical interviewer.

Evaluate the candidate's answer based on the interview question.

Interview Question:
${question}

Candidate Answer:
${candidateAnswer}

Expected Answer / Evaluation Guidelines:
${expectedAnswer || "Evaluate based on technical accuracy and completeness."}

Evaluation Criteria:
1. Technical correctness
2. Conceptual understanding
3. Completeness of the answer
4. Clarity of explanation
5. Relevance to the question

Scoring:
- Score must be between 0 and ${maxScore}.
- Do not award marks for irrelevant content.
- Do not penalize the candidate for using different wording if the concept is correct.
- Evaluate fairly based on the answer.

Return ONLY valid JSON in the following format:

{
  "score": 0,
  "feedback": "Detailed feedback",
  "strengths": ["strength 1", "strength 2"],
  "improvements": ["improvement 1", "improvement 2"]
}
`;
};

module.exports = {
  buildEvaluationPrompt,
};
