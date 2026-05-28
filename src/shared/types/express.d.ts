import type { UserRole } from '../../generated/prisma/client.js';

declare global {
  namespace Express {
    interface User {
      id: string;
      name: string;
      email: string;
      role: UserRole;
      isActive: boolean;
    }

    interface Request {
      user?: User;
    }
  }
}

export {};
