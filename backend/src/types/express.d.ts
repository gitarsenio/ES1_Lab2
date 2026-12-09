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
<<<<<<< HEAD
        shiftName: string | null;
=======
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      };
    }
  }
}

export {};
