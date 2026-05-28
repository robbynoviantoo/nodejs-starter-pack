import { logger } from '../config/logger.js';
import { prisma } from './prisma.js';
import { connectMongoDB, disconnectMongoDB } from './mongoose.js';
import { connectRedis, disconnectRedis } from './redis.js';

export async function connectDatabases() {
  await prisma.$connect();
  logger.info('SQL database connected via Prisma');

  await connectMongoDB();
  await connectRedis();
}

export async function disconnectDatabases() {
  await Promise.all([prisma.$disconnect(), disconnectMongoDB(), disconnectRedis()]);
  logger.info('Database connections closed');
}
