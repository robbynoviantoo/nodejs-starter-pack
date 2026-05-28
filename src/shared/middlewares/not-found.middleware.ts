import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import { AppError } from '../errors/app-error.js';

export const notFoundMiddleware: RequestHandler = (req, _res, next) => {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, httpStatus.NOT_FOUND));
};
