export type UserRole = 'ADMIN' | 'COORDENADOR' | 'DIRECCAO';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  shiftId: number | null;
  homePath: string;
}

interface ApiErrorBody {
  message?: string;
}

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
    });
  } catch {
    throw new ApiError('Não foi possível contactar o servidor. Confirme se a API está em execução.', 0);
  }

  const body = await response.json().catch(() => ({})) as ApiErrorBody & T;
  if (!response.ok) {
    throw new ApiError(body.message ?? 'O pedido não foi concluído. Tente novamente.', response.status);
  }
  return body as T;
}

export const authApi = {
  login: (email: string, password: string) => apiRequest<{ user: AuthUser; message: string }>('/auth/login', {
    method: 'POST', body: JSON.stringify({ email, password }),
  }),
  me: () => apiRequest<{ user: AuthUser }>('/auth/me'),
  logout: () => apiRequest<{ message: string }>('/auth/logout', { method: 'POST' }),
  validateArea: (role: UserRole) => {
    const paths: Record<UserRole, string> = {
      ADMIN: '/access/administrator',
      COORDENADOR: '/access/coordinator',
      DIRECCAO: '/access/direction',
    };
    return apiRequest<{ allowed: boolean; area: string; message: string }>(paths[role]);
  },
};
