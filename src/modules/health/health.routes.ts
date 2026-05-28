import { Router } from 'express';
import { getHealth } from './health.controller.js';

export const healthRoutes = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Check service health
 *     responses:
 *       200:
 *         description: Service is healthy
 */
healthRoutes.get('/', getHealth);
