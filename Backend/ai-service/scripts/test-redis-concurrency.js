const API_URL = "http://localhost:5005/ai-management/api/ai/generate-questions";

const payload = {
  jobRole: "Backend Developer",
  experienceLevel: "MID",
  technology: "Node.js",
  numberOfQuestions: 5,
  difficulty: "MIXED",
  topics: ["Node.js", "Express", `Redis concurrency test ${Date.now()}`],
};

const sendRequest = async (requestNumber) => {
  const startTime = Date.now();

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.AI_SERVICE_TOKEN
          ? {
              Authorization: `Bearer ${process.env.AI_SERVICE_TOKEN}`,
            }
          : {}),
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    console.log({
      request: requestNumber,
      status: response.status,
      duration: `${Date.now() - startTime} ms`,
      success: response.ok,
    });

    return result;
  } catch (error) {
    console.error(`Request ${requestNumber} failed:`, error.message);
    throw error;
  }
};

const runTest = async () => {
  console.log("Starting 5 simultaneous requests...");

  const startTime = Date.now();

  const results = await Promise.allSettled(
    Array.from({ length: 5 }, (_, index) => sendRequest(index + 1)),
  );

  const successful = results.filter(
    (result) => result.status === "fulfilled",
  ).length;

  console.log("\nConcurrency Test Summary");
  console.log("------------------------");
  console.log("Total requests:", results.length);
  console.log("Successful requests:", successful);
  console.log("Failed requests:", results.length - successful);
  console.log("Total duration:", `${Date.now() - startTime} ms`);
};

runTest();
