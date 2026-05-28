import type { Prisma } from '../../generated/prisma/client.js';
import httpStatus from 'http-status';
import { prisma } from '../../database/prisma.js';
import { AppError } from '../../shared/errors/app-error.js';
import { getPagination, getPaginationMeta } from '../../shared/utils/pagination.js';
import { hashPassword } from '../../shared/utils/password.js';

type ListUsersInput = {
  page?: number;
  limit?: number;
  search?: string;
};

type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  role?: 'USER' | 'ADMIN';
};

type UpdateUserInput = {
  name?: string;
  email?: string;
  role?: 'USER' | 'ADMIN';
  isActive?: boolean;
};

const userSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
  updatedAt: true
} as const;

export const userService = {
  async list(input: ListUsersInput) {
    const { page, limit, skip } = getPagination(input);
    const where: Prisma.UserWhereInput = {
      deletedAt: null,
      OR: input.search
        ? [
            { name: { contains: input.search, mode: 'insensitive' } },
            { email: { contains: input.search, mode: 'insensitive' } }
          ]
        : undefined
    };

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: userSelect,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.user.count({ where })
    ]);

    return {
      users,
      meta: getPaginationMeta(total, page, limit)
    };
  },

  async findById(id: string) {
    const user = await prisma.user.findFirst({
      where: {
        id,
        deletedAt: null
      },
      select: userSelect
    });

    if (!user) {
      throw new AppError('User not found', httpStatus.NOT_FOUND);
    }

    return user;
  },

  async create(input: CreateUserInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email }
    });

    if (existingUser) {
      throw new AppError('Email already registered', httpStatus.CONFLICT);
    }

    return prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        passwordHash: await hashPassword(input.password),
        role: input.role
      },
      select: userSelect
    });
  },

  async update(id: string, input: UpdateUserInput) {
    await this.findById(id);

    if (input.email) {
      const existingUser = await prisma.user.findFirst({
        where: {
          email: input.email,
          id: { not: id }
        }
      });

      if (existingUser) {
        throw new AppError('Email already used', httpStatus.CONFLICT);
      }
    }

    return prisma.user.update({
      where: { id },
      data: input,
      select: userSelect
    });
  },

  async remove(id: string) {
    await this.findById(id);

    return prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        isActive: false
      },
      select: userSelect
    });
  }
};
