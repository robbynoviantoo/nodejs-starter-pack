import type { ErrorRequestHandler } from 'express';
import { Prisma } from '../../generated/prisma/client.js';
import httpStatus from 'http-status';
import { ZodError } from 'zod';
import { env } from '../../config/env.js';
import { logger } from '../../config/logger.js';
import { AppError } from './app-error.js';

export const errorMiddleware: ErrorRequestHandler = (error, _req, res, _next) => {
  let statusCode: number = httpStatus.INTERNAL_SERVER_ERROR;
  let message = 'Internal server error';
  let details: unknown;

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof ZodError) {
    statusCode = httpStatus.BAD_REQUEST;
    message = 'Validation error';
    details = error.flatten();
  } else if (error instanceof Prisma.PrismaClientKnownRequestError) {
    statusCode = httpStatus.BAD_REQUEST;
    message = `Database error: ${error.code}`;
    details = error.meta;
  } else if (error instanceof Error) {
    message = error.message;
  }

  logger.error({ error }, message);

  res.status(statusCode).json({
    success: false,
    message,
    details,
    stack: env.NODE_ENV === 'production' ? undefined : error.stack
  });
};
