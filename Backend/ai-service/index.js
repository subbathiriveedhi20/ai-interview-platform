require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");

const aiRoutes = require("./routes/ai.routes");
const healthRoutes = require("./routes/health.routes");
const errorMiddleware = require("./middleware/error.middleware");
const requestLogger = require("./middleware/request-logger.middleware");
const aiRateLimiter = require("./middleware/rate-limit.middleware");

const { connectRedis, redisClient } = require("./config/redis.config");

const app = express();

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5005;
const endpoint = "/ai-management/api";

app.use(requestLogger);
app.use("/", healthRoutes);
app.use(endpoint, aiRateLimiter, aiRoutes);

// Centralized error handler
app.use(errorMiddleware);

const startServer = async () => {
  try {
    await connectRedis();

    const server = app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });

    let isShuttingDown = false;

    const shutdown = async (signal) => {
      if (isShuttingDown) return;

      isShuttingDown = true;

      console.log(`${signal} received. Shutting down gracefully...`);

      server.close(async (error) => {
        if (error) {
          console.error("Error closing HTTP server:", error.message);
          process.exit(1);
        }

        console.log("HTTP server closed.");

        try {
          if (redisClient.isOpen) {
            await redisClient.quit();
            console.log("Redis connection closed.");
          }

          process.exit(0);
        } catch (error) {
          console.error("Error closing Redis:", error.message);
          process.exit(1);
        }
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Failed to start AI Service:", error.message);
    process.exit(1);
  }
};

startServer();
