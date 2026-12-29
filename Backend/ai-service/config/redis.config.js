const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL,

  socket: {
    connectTimeout: 10000,

    reconnectStrategy: (retries) => {
      // Stop reconnecting after 10 attempts
      if (retries > 10) {
        console.error("Redis: Maximum reconnection attempts reached");

        return new Error("Redis reconnection limit exceeded");
      }

      // Exponential backoff: 1s, 2s, 4s, 8s...
      const delay = Math.min(1000 * 2 ** retries, 30000);

      // Add random jitter to avoid simultaneous reconnects
      const jitter = Math.floor(Math.random() * 1000);

      const retryDelay = delay + jitter;

      console.log(
        `Redis reconnecting in ${retryDelay}ms. Attempt: ${retries + 1}`,
      );

      return retryDelay;
    },
  },

  // Fail commands immediately when Redis is disconnected
  // instead of queuing them until reconnection.
  disableOfflineQueue: true,
});

redisClient.on("connect", () => {
  console.log("Redis connecting...");
});

redisClient.on("ready", () => {
  console.log("Redis connected successfully");
});

redisClient.on("error", (error) => {
  console.error("Redis error:", error.message);
});

redisClient.on("reconnecting", () => {
  console.log("Redis reconnecting...");
});

const connectRedis = async () => {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
};

module.exports = {
  redisClient,
  connectRedis,
};
