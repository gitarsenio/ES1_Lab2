import type { UserRole } from '../utils/auth.js';

declare global {
  namespace Express {
    interface Request {
      authUser?: {
        id: number;
        name: string;
        email: string;
        role: UserRole;
        shiftId: number | null;
        shiftName: string | null;
      };
    }
  }
}

export {};
