export type UserRole = 'ADMIN' | 'COORDENADOR' | 'DIRECCAO';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  shiftId: number | null;
<<<<<<< HEAD
  shiftName: string | null;
  homePath: string;
}

=======
  homePath: string;
}

export interface SchoolClass {
  id_turma: number;
  designacao: string;
  ano_lectivo: string;
  turno: string;
}

>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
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

<<<<<<< HEAD
interface ApiErrorBody {
  message?: string;
}
=======
interface ApiErrorBody { message?: string; }
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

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
<<<<<<< HEAD
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
=======
      headers: {
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
    });
  } catch {
    throw new ApiError('Não foi possível contactar o servidor. Confirme se a API está em execução.', 0);
  }
<<<<<<< HEAD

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
=======
  const body = await response.json().catch(() => ({})) as ApiErrorBody & T;
  if (!response.ok) throw new ApiError(body.message ?? 'O pedido não foi concluído. Tente novamente.', response.status);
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
    return apiRequest<{ allowed: boolean; area: string }>(paths[role]);
  },
};

export const alunosApi = {
  list: (filters: { search?: string; turmaId?: string; estado?: string }) => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.turmaId) params.set('turmaId', filters.turmaId);
    if (filters.estado && filters.estado !== 'TODOS') params.set('estado', filters.estado);
    const query = params.toString();
    return apiRequest<{ alunos: Student[] }>(`/alunos${query ? `?${query}` : ''}`);
  },
  classes: () => apiRequest<{ turmas: SchoolClass[] }>('/turmas'),
  create: (payload: StudentPayload) => apiRequest<{ message: string; aluno: Student }>('/alunos', {
    method: 'POST', body: JSON.stringify(payload),
  }),
  update: (id: number, payload: StudentPayload) => apiRequest<{ message: string; aluno: Student }>(`/alunos/${id}`, {
    method: 'PUT', body: JSON.stringify(payload),
  }),
  remove: (id: number) => apiRequest<{ message: string }>(`/alunos/${id}`, { method: 'DELETE' }),
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
};
