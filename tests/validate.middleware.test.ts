import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { validate } from '../src/shared/middlewares/validate.middleware.js';

describe('validate middleware', () => {
  it('does not rewrite req.query when schema only validates body', async () => {
    const app = express();

    app.use(express.json());
    app.post(
      '/login',
      validate(
        z.object({
          body: z.object({
            email: z.string().email().toLowerCase(),
            password: z.string().min(1)
          })
        })
      ),
      (req, res) => {
        res.json({ body: req.body });
      }
    );

    const response = await request(app).post('/login').send({
      email: 'USER@EXAMPLE.COM',
      password: 'password123'
    });

    expect(response.status).toBe(200);
    expect(response.body.body.email).toBe('user@example.com');
  });

  it('keeps coerced query values available to controllers', async () => {
    const app = express();

    app.get(
      '/users',
      validate(
        z.object({
          query: z.object({
            page: z.coerce.number().int().positive(),
            search: z.string().trim().optional()
          })
        })
      ),
      (req, res) => {
        res.json({ query: req.query });
      }
    );

    const response = await request(app).get('/users?page=2&search= admin ');

    expect(response.status).toBe(200);
    expect(response.body.query).toEqual({
      page: 2,
      search: 'admin'
    });
  });
});
