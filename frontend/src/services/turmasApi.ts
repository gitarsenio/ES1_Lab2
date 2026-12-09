import { apiRequest } from '../api';

export interface Turma {
  id_turma: number;
  designacao: string;
  ano_lectivo: string;
  id_turno: number;
  turno: string;
  id_curso: number;
  curso: string;
  id_classe: number;
  classe: string;
  total_alunos: number;
}

export interface TurmaPayload {
  turnoId: number;
  cursoId: number;
  classeId: number;
  designacao: string;
  anoLectivo: string;
}

export interface TurmaOpcoes {
  turnos: Array<{ id_turno: number; designacao: string }>;
  cursos: Array<{ id_curso: number; nome: string }>;
  classes: Array<{ id_classe: number; designacao: string }>;
}

export const turmasApi = {
  list: () => apiRequest<{ turmas: Turma[] }>('/turmas'),
  opcoes: () => apiRequest<TurmaOpcoes>('/turmas/opcoes'),
  create: (payload: TurmaPayload) =>
    apiRequest<{ message: string; turma: Turma }>('/turmas', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: number, payload: TurmaPayload) =>
    apiRequest<{ message: string; turma: Turma }>(`/turmas/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id: number) => apiRequest<{ message: string }>(`/turmas/${id}`, { method: 'DELETE' }),
};
