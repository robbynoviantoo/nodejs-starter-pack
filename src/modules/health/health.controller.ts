import { env } from '../../config/env.js';
import { prisma } from '../../database/prisma.js';
import { redisClient } from '../../database/redis.js';
import { successResponse } from '../../shared/utils/api-response.js';
import { asyncHandler } from '../../shared/middlewares/async-handler.js';

export const getHealth = asyncHandler(async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;

  res.json(
    successResponse(
      {
        app: env.APP_NAME,
        environment: env.NODE_ENV,
        uptime: process.uptime(),
        sql: 'connected',
        mongo: env.MONGODB_ENABLED ? 'enabled' : 'disabled',
        redis: env.REDIS_ENABLED ? (redisClient.isOpen ? 'connected' : 'disconnected') : 'disabled'
      },
      'Service healthy'
    )
  );
});
