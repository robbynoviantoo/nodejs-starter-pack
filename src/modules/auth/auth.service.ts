import httpStatus from 'http-status';
import { prisma } from '../../database/prisma.js';
import { AppError } from '../../shared/errors/app-error.js';
import { comparePassword, hashPassword } from '../../shared/utils/password.js';
import { signAccessToken, signRefreshToken } from '../../shared/utils/jwt.js';

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

type LoginInput = {
  email: string;
  password: string;
};

const safeUserSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
  updatedAt: true
} as const;

function buildTokenPair(user: { id: string; role: string }) {
  const payload = {
    sub: user.id,
    role: user.role
  };

  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload)
  };
}

export const authService = {
  async register(input: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email }
    });

    if (existingUser) {
      throw new AppError('Email already registered', httpStatus.CONFLICT);
    }

    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        passwordHash: await hashPassword(input.password)
      },
      select: safeUserSelect
    });

    return {
      user,
      tokens: buildTokenPair(user)
    };
  },

  async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email }
    });

    if (!user || user.deletedAt || !user.isActive) {
      throw new AppError('Invalid email or password', httpStatus.UNAUTHORIZED);
    }

    const passwordValid = await comparePassword(input.password, user.passwordHash);

    if (!passwordValid) {
      throw new AppError('Invalid email or password', httpStatus.UNAUTHORIZED);
    }

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      },
      tokens: buildTokenPair(user)
    };
  }
};
