const Redis = require("ioredis");

const logger = require("../utils/logger");
const { config } = require("./index");

class RedisClient {
  static instance = null;
  static isConnected = false;

  constructor() {
    throw new Error(
      "Use RedisClient.getInstance() instead of new RedisClient()",
    );
  }

  static getInstance() {
    if (!RedisClient.instance) {
      RedisClient.instance = new Redis(config.REDIS_URL, {
        retryStrategy: (times) => {
          const delay = Math.min(times * 50, 2000);

          logger.warn(`Redis reconnecting in ${delay}ms (attempt ${times})`);

          return delay;
        },
        maxRetriesPerRequest: 3,
      });

      RedisClient.instance.on("connect", () => {
        RedisClient.isConnected = true;
        logger.info(" Redis Connected");
      });

      RedisClient.instance.on("error", (err) => {
        RedisClient.isConnected = false;
        logger.error(" Redis Error:", err);
      });

      RedisClient.instance.on("close", () => {
        RedisClient.isConnected = false;
        logger.warn(" Redis Connection Closed");
      });
    }

    return RedisClient.instance;
  }
}

module.exports = RedisClient;
