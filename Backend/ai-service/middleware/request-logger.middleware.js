const { randomUUID } = require("crypto");

const requestLogger = (req, res, next) => {
  const requestId = randomUUID();
  const startTime = Date.now();

  req.requestId = requestId;

  res.setHeader("X-Request-ID", requestId);

  res.on("finish", () => {
    const executionTime = Date.now() - startTime;

    console.log({
      requestId,
      method: req.method,
      endpoint: req.originalUrl,
      statusCode: res.statusCode,
      executionTimeMs: executionTime,
      timestamp: new Date().toISOString(),
    });
  });

  next();
};

module.exports = requestLogger;
