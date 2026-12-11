export type UserRole = 'ADMIN' | 'COORDENADOR' | 'DIRECCAO';

export interface SchoolClass {
  id_turma: number;
  designacao: string;
  ano_lectivo: string;
  turno: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  shiftId: number | null;
  shiftName: string | null;
  homePath: string;
}

export interface Student {
  id_aluno: number;
  nome: string;
  sexo: 'M' | 'F';
  data_nascimento: string;
  endereco: string | null;
  estado: 'ACTIVO' | 'INACTIVO' | 'TRANSFERIDO';
  id_turma: number;
  turma: string;
  turno: string;
  telefones: string[];
}

export interface StudentPayload {
  nome: string;
  sexo: 'M' | 'F';
  dataNascimento: string;
  endereco: string;
  estado: Student['estado'];
  turmaId: number;
  telefones: string[];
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
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
    });
  } catch {
    throw new ApiError('Não foi possível contactar o servidor. Confirme se a API está em execução.', 0);
  }

  const body = (await response.json().catch(() => ({}))) as ApiErrorBody & T;
  if (!response.ok) {
    throw new ApiError(body.message ?? 'O pedido não foi concluído. Tente novamente.', response.status);
  }
  return body;
}

const areaPaths: Record<UserRole, string> = {
  ADMIN: '/access/administrator',
  COORDENADOR: '/access/coordinator',
  DIRECCAO: '/access/direction',
};

export const authApi = {
  login: (email: string, password: string) =>
    apiRequest<{ user: AuthUser; message: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => apiRequest<{ user: AuthUser }>('/auth/me'),
  logout: () => apiRequest<{ message: string }>('/auth/logout', { method: 'POST' }),
  validateArea: (role: UserRole) => apiRequest<{ allowed: boolean; area: string }>(areaPaths[role]),
};
