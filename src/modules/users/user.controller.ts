import { paginatedResponse, successResponse } from '../../shared/utils/api-response.js';
import { asyncHandler } from '../../shared/middlewares/async-handler.js';
import { userService } from './user.service.js';

export const listUsers = asyncHandler(async (req, res) => {
  const result = await userService.list(req.query);
  res.json(paginatedResponse(result.users, result.meta));
});

export const getUser = asyncHandler(async (req, res) => {
  const user = await userService.findById(String(req.params.id));
  res.json(successResponse(user));
});

export const createUser = asyncHandler(async (req, res) => {
  const user = await userService.create(req.body);
  res.status(201).json(successResponse(user, 'User created'));
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.update(String(req.params.id), req.body);
  res.json(successResponse(user, 'User updated'));
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await userService.remove(String(req.params.id));
  res.json(successResponse(user, 'User deleted'));
});
