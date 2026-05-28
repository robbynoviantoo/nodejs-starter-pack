import { Router } from 'express';
import { authenticate, authorize } from '../../shared/middlewares/auth.middleware.js';
import { validate } from '../../shared/middlewares/validate.middleware.js';
import { createUser, deleteUser, getUser, listUsers, updateUser } from './user.controller.js';
import { createUserSchema, listUsersSchema, updateUserSchema, userIdSchema } from './user.validation.js';

export const userRoutes = Router();

userRoutes.use(authenticate);

/**
 * @openapi
 * /users:
 *   get:
 *     tags:
 *       - Users
 *     summary: List users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User list
 */
userRoutes.get('/', validate(listUsersSchema), listUsers);

/**
 * @openapi
 * /users:
 *   post:
 *     tags:
 *       - Users
 *     summary: Create user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: User created
 */
userRoutes.post('/', authorize('ADMIN'), validate(createUserSchema), createUser);

/**
 * @openapi
 * /users/{id}:
 *   get:
 *     tags:
 *       - Users
 *     summary: Get user by id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User detail
 */
userRoutes.get('/:id', validate(userIdSchema), getUser);
userRoutes.patch('/:id', authorize('ADMIN'), validate(updateUserSchema), updateUser);
userRoutes.delete('/:id', authorize('ADMIN'), validate(userIdSchema), deleteUser);
