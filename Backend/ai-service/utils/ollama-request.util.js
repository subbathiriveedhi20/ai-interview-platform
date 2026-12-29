const { OLLAMA_BASE_URL, OLLAMA_MODEL } = require("../config/ollama.config");

const OLLAMA_TIMEOUT = 120000; // 2 minutes

const ollamaRequest = async (messages, options = {}) => {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, OLLAMA_TIMEOUT);

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        messages,
        stream: false,
        format: "json",
        ...options,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const error = new Error(`Ollama returned status ${response.status}`);
      error.status = 502;
      throw error;
    }

    const data = await response.json();

    if (!data.message || typeof data.message.content !== "string") {
      const error = new Error("Invalid response received from Ollama");
      error.status = 502;
      throw error;
    }

    return data.message.content;
  } catch (error) {
    if (error.name === "AbortError") {
      const timeoutError = new Error("AI request timed out");
      timeoutError.status = 504;
      throw timeoutError;
    }

    if (error.status) {
      throw error;
    }

    const serviceError = new Error("Unable to connect to AI service");
    serviceError.status = 502;
    throw serviceError;
  } finally {
    clearTimeout(timeoutId);
  }
};

module.exports = ollamaRequest;
