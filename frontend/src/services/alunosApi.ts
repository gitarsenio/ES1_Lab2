import { apiRequest, type SchoolClass, type Student, type StudentPayload } from '../api';

export interface AlunosFilters {
  search?: string;
  turmaId?: string;
  estado?: string;
}

export const alunosApi = {
  list(filters: AlunosFilters = {}) {
    const params = new URLSearchParams();
    if (filters.search?.trim()) params.set('search', filters.search.trim());
    if (filters.turmaId) params.set('turmaId', filters.turmaId);
    if (filters.estado && filters.estado !== 'TODOS') params.set('estado', filters.estado);
    const query = params.toString();
    return apiRequest<{ alunos: Student[] }>(`/alunos${query ? `?${query}` : ''}`);
  },

  classes() {
    // Endpoint próprio do RF04 para não ocupar /api/turmas, reservado ao RF03.
    return apiRequest<{ turmas: SchoolClass[] }>('/alunos/turmas');
  },

  create(payload: StudentPayload) {
    return apiRequest<{ message: string; aluno: Student }>('/alunos', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  update(id: number, payload: StudentPayload) {
    return apiRequest<{ message: string; aluno: Student }>(`/alunos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  remove(id: number) {
    return apiRequest<{ message: string }>(`/alunos/${id}`, { method: 'DELETE' });
  },
};
