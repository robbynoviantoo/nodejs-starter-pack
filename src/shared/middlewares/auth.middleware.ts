import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import { prisma } from '../../database/prisma.js';
import { AppError } from '../errors/app-error.js';
import { verifyAccessToken } from '../utils/jwt.js';
import { asyncHandler } from './async-handler.js';

export const authenticate = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined;

  if (!token) {
    throw new AppError('Unauthorized', httpStatus.UNAUTHORIZED);
  }

  const payload = verifyAccessToken(token);
  const user = await prisma.user.findFirst({
    where: {
      id: payload.sub,
      deletedAt: null,
      isActive: true
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true
    }
  });

  if (!user) {
    throw new AppError('Unauthorized', httpStatus.UNAUTHORIZED);
  }

  req.user = user;
  next();
});

export function authorize(...roles: string[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      next(new AppError('Forbidden', httpStatus.FORBIDDEN));
      return;
    }

    next();
  };
}
