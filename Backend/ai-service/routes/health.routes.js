const express = require("express");
const router = express.Router();

const { redisClient } = require("../config/redis.config");

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || "http://localhost:11434";

// Liveness check
router.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    service: "ai-service",
    status: "alive",
    timestamp: new Date().toISOString(),
  });
});

// Check Ollama availability
const checkOllama = async () => {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 3000);

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`, {
      signal: controller.signal,
    });

    return response.ok;
  } catch (error) {
    return false;
  } finally {
    clearTimeout(timeout);
  }
};

// Readiness check
router.get("/ready", async (req, res) => {
  const redisReady = redisClient.isReady;
  const ollamaReady = await checkOllama();

  // Ollama is required for question generation.
  // Redis is optional because we support fallback generation.
  const isReady = ollamaReady;

  return res.status(isReady ? 200 : 503).json({
    success: isReady,
    service: "ai-service",
    status: isReady ? "ready" : "not_ready",
    dependencies: {
      redis: redisReady ? "connected" : "unavailable",
      ollama: ollamaReady ? "connected" : "unavailable",
    },
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
