import { z } from 'zod';

export const listUsersSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).optional(),
    search: z.string().trim().optional()
  })
});

export const userIdSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  })
});

export const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100),
    email: z.string().email().toLowerCase(),
    password: z.string().min(8).max(72),
    role: z.enum(['USER', 'ADMIN']).optional()
  })
});

export const updateUserSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    name: z.string().min(2).max(100).optional(),
    email: z.string().email().toLowerCase().optional(),
    role: z.enum(['USER', 'ADMIN']).optional(),
    isActive: z.boolean().optional()
  })
});
