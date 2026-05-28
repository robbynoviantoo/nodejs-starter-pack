import { createClient } from 'redis';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

export const redisClient = createClient({
  url: env.REDIS_URL
});

redisClient.on('error', (error) => {
  logger.error({ error }, 'Redis error');
});

export async function connectRedis() {
  if (!env.REDIS_ENABLED) {
    logger.info('Redis disabled');
    return;
  }

  if (!redisClient.isOpen) {
    await redisClient.connect();
    logger.info('Redis connected');
  }
}

export async function disconnectRedis() {
  if (redisClient.isOpen) {
    await redisClient.disconnect();
    logger.info('Redis disconnected');
  }
}
