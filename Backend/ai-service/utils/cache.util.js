const crypto = require("crypto");
const { redisClient } = require("../config/redis.config");

const CACHE_TTL = 600; // 10 minutes

const generateCacheKey = (data) => {
  const hash = crypto
    .createHash("sha256")
    .update(JSON.stringify(data))
    .digest("hex");

  return `ai:questions:v1:${hash}`;
};

const getCache = async (key) => {
  try {
    const cachedData = await redisClient.get(key);

    if (!cachedData) {
      return null;
    }

    return JSON.parse(cachedData);
  } catch (error) {
    console.error("Redis cache read error:", error.message);

    // Cache failure should not block AI generation
    return null;
  }
};

const setCache = async (key, value) => {
  try {
    await redisClient.set(key, JSON.stringify(value), {
      EX: CACHE_TTL,
    });

    console.log("Redis cache stored successfully");
  } catch (error) {
    console.error("Redis cache write error:", error.message);

    // Cache failure should not block the response
  }
};

const acquireLock = async (key, ttl = 150000) => {
  try {
    if (!redisClient.isReady) {
      return { available: false, acquired: false };
    }

    const token = crypto.randomUUID();
    const lockKey = `ai:lock:${key}`;

    const result = await redisClient.set(lockKey, token, {
      NX: true,
      PX: ttl,
    });

    return {
      available: true,
      acquired: result === "OK",
      token: result === "OK" ? token : null,
      lockKey,
    };
  } catch (error) {
    console.error("Redis lock acquisition error:", error.message);

    return { available: false, acquired: false };
  }
};

const releaseLock = async (lockKey, token) => {
  try {
    const script = `
      if redis.call("GET", KEYS[1]) == ARGV[1] then
        return redis.call("DEL", KEYS[1])
      else
        return 0
      end
    `;

    await redisClient.eval(script, {
      keys: [lockKey],
      arguments: [token],
    });
  } catch (error) {
    console.error("Redis lock release error:", error.message);
  }
};

const renewLock = async (lockKey, token, ttl = 150000) => {
  try {
    const script = `
      if redis.call("GET", KEYS[1]) == ARGV[1] then
        return redis.call("PEXPIRE", KEYS[1], ARGV[2])
      else
        return 0
      end
    `;

    const result = await redisClient.eval(script, {
      keys: [lockKey],
      arguments: [token, String(ttl)],
    });

    return result === 1;
  } catch (error) {
    console.error("Redis lock renewal error:", error.message);
    return false;
  }
};

module.exports = {
  generateCacheKey,
  getCache,
  setCache,
  acquireLock,
  releaseLock,
  renewLock,
};
