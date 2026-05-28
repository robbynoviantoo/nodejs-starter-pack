import { successResponse } from '../../shared/utils/api-response.js';
import { asyncHandler } from '../../shared/middlewares/async-handler.js';
import { authService } from './auth.service.js';

export const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);
  res.status(201).json(successResponse(result, 'User registered'));
});

export const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  res.json(successResponse(result, 'Login success'));
});

export const me = asyncHandler(async (req, res) => {
  res.json(successResponse(req.user, 'Authenticated user'));
});
