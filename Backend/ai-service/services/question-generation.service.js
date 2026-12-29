const ollamaRequest = require("../utils/ollama-request.util");

const {
  generateCacheKey,
  getCache,
  setCache,
  acquireLock,
  renewLock,
  releaseLock,
} = require("../utils/cache.util");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const LOCK_TTL = 150000;
const LOCK_RENEWAL_INTERVAL = 30000;
const MAX_WAIT_TIME = 125000;

const generateQuestions = async ({
  jobRole,
  experienceLevel,
  technology,
  numberOfQuestions = 5,
  difficulty = "MIXED",
  topics = [],
}) => {
  const cacheData = {
    jobRole,
    experienceLevel,
    technology,
    numberOfQuestions,
    difficulty,
    topics,
  };

  const cacheKey = generateCacheKey(cacheData);

  let lock = null;
  let lockRenewalTimer = null;
  let renewalInProgress = false;

  // Start renewing only when this request owns the lock
  const startLockRenewal = () => {
    lockRenewalTimer = setInterval(async () => {
      if (renewalInProgress) return;

      renewalInProgress = true;

      try {
        const renewed = await renewLock(lock.lockKey, lock.token, LOCK_TTL);

        if (renewed) {
          console.log("Redis generation lock renewed");
        } else {
          console.error("Redis generation lock renewal failed");
        }
      } finally {
        renewalInProgress = false;
      }
    }, LOCK_RENEWAL_INTERVAL);
  };

  try {
    // 1. Check Redis cache
    const cachedQuestions = await getCache(cacheKey);

    if (cachedQuestions) {
      console.log("Redis cache hit: Returning cached questions");
      return cachedQuestions;
    }

    console.log("Redis cache miss");

    // 2. Try to acquire distributed lock
    lock = await acquireLock(cacheKey, LOCK_TTL);

    if (!lock.available) {
      console.log("Redis unavailable: Generating questions without cache");
    }

    // 3. Wait if another request owns the lock
    if (lock.available && !lock.acquired) {
      console.log("Another request is generating questions. Waiting...");

      const waitUntil = Date.now() + MAX_WAIT_TIME;

      while (Date.now() < waitUntil) {
        await delay(500);

        // Check whether generated questions are available
        const questions = await getCache(cacheKey);

        if (questions) {
          console.log("Redis cache hit after waiting");
          return questions;
        }

        // Try acquiring the lock again
        lock = await acquireLock(cacheKey, LOCK_TTL);

        if (!lock.available) {
          console.log(
            "Redis unavailable while waiting. Continuing without cache.",
          );
          break;
        }

        if (lock.acquired) {
          console.log("Redis generation lock acquired after waiting");
          break;
        }
      }

      if (lock.available && !lock.acquired) {
        const error = new Error(
          "Question generation is taking too long. Please retry.",
        );

        error.status = 503;
        throw error;
      }
    }

    // 4. Start lock renewal if this request owns the lock
    if (lock?.acquired) {
      console.log("Redis generation lock acquired");
      startLockRenewal();
    }

    // 5. Generate questions using Ollama
    console.log("Generating questions using Ollama");

    const prompt = `
You are an expert technical interviewer.

Generate ${numberOfQuestions} interview questions for the following requirements.

Job Role: ${jobRole}
Experience Level: ${experienceLevel}
Technology: ${technology}
Difficulty: ${difficulty}
Topics: ${topics.length ? topics.join(", ") : "Relevant topics"}

Requirements:
1. Generate relevant technical interview questions.
2. Questions must match the candidate's experience level.
3. Avoid duplicate questions.
4. Questions must be clear and interview-ready.
5. Include a suggested answer for each question.
6. Include a difficulty level for each question.

Return ONLY valid JSON in this format:

{
  "questions": [
    {
      "question": "Question text",
      "expectedAnswer": "Suggested answer",
      "difficulty": "MEDIUM",
      "topic": "Node.js"
    }
  ]
}
`;

    // 6. Call Ollama
    const content = await ollamaRequest([
      {
        role: "system",
        content:
          "You are an expert technical interviewer who generates structured interview questions.",
      },
      {
        role: "user",
        content: prompt,
      },
    ]);

    // 7. Parse and validate response
    const parsedResponse = JSON.parse(content);

    if (!Array.isArray(parsedResponse.questions)) {
      const error = new Error("Invalid question generation response");

      error.status = 502;
      throw error;
    }

    // 8. Store questions in Redis
    await setCache(cacheKey, parsedResponse.questions);

    console.log("Questions stored in Redis cache");

    return parsedResponse.questions;
  } catch (error) {
    console.error("Question Generation Error:", error.message);

    if (error.status) {
      throw error;
    }

    const serviceError = new Error("Unable to generate interview questions");

    serviceError.status = 502;
    throw serviceError;
  } finally {
    // 9. Stop lock renewal
    if (lockRenewalTimer) {
      clearInterval(lockRenewalTimer);
    }

    // 10. Release lock only if this request owns it
    if (lock?.acquired) {
      await releaseLock(lock.lockKey, lock.token);

      console.log("Redis generation lock released");
    }
  }
};

module.exports = {
  generateQuestions,
};
