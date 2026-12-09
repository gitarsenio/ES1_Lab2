<<<<<<< HEAD
import { apiRequest, type Student, type StudentPayload } from '../api';
=======
import { apiRequest, type SchoolClass, type Student, type StudentPayload } from '../api';
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

export interface AlunosFilters {
  search?: string;
  turmaId?: string;
  estado?: string;
}

export type GravidadeOcorrencia = 'BAIXA' | 'MEDIA' | 'ALTA' | 'MUITO_ALTA';
export type TipoInterveniente = 'PROFESSOR' | 'FUNCIONARIO' | 'OUTRO';
export type EstadoMedida = 'PENDENTE' | 'EM_CURSO' | 'CUMPRIDA' | 'INCUMPRIDA';

export interface HistoricoTestemunha {
  id_testemunha: number;
  id_ocorrencia: number;
  nome: string;
  tipo_interveniente: TipoInterveniente;
  funcao: string | null;
  contacto: string | null;
  depoimento: string | null;
}

export interface HistoricoMedida {
  id_medida: number;
  id_ocorrencia_aluno: number;
  designacao: string;
  descricao: string;
  data_aplicacao: string;
  prazo: string | null;
  estado: EstadoMedida;
  observacoes: string | null;
  data_actualizacao: string;
}

export interface HistoricoOcorrencia {
  id_ocorrencia: number;
  id_ocorrencia_aluno: number;
  data_ocorrencia: string;
  hora_ocorrencia: string;
  local: string;
  tipo: string;
  gravidade: GravidadeOcorrencia;
  descricao: string;
  data_registo: string;
  registado_por: string;
  participacao: string | null;
  observacao: string | null;
  testemunhas: HistoricoTestemunha[];
  medidas: HistoricoMedida[];
}

export interface HistoricoAlunoData {
  id_aluno: number;
  id_turma: number;
  turma_designacao: string;
  ano_lectivo: string;
  id_turno: number;
  turno_designacao: string;
  curso_nome: string;
  classe_designacao: string;
  nome: string;
  sexo: 'M' | 'F';
  data_nascimento: string;
  endereco: string | null;
  estado: 'ACTIVO' | 'INACTIVO' | 'TRANSFERIDO';
  telefones: string[];
}

export interface HistoricoAlunoResponse {
  aluno: HistoricoAlunoData;
  resumo: {
    total_ocorrencias: number;
    total_medidas: number;
    medidas_pendentes: number;
    medidas_em_curso: number;
    medidas_cumpridas: number;
    medidas_incumpridas: number;
  };
  historico: HistoricoOcorrencia[];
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

<<<<<<< HEAD
=======
  classes() {
    // Endpoint próprio do RF04 para não ocupar /api/turmas, reservado ao RF03.
    return apiRequest<{ turmas: SchoolClass[] }>('/alunos/turmas');
  },

>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  history(id: number) {
    return apiRequest<HistoricoAlunoResponse>(`/alunos/${id}/historico`);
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
