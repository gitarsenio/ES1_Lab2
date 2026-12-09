import { apiRequest } from '../api';
import type { EstadoMedida, GravidadeOcorrencia } from './alunosApi';

export interface MedidaItem {
  id_medida: number;
  id_ocorrencia_aluno: number;
  designacao: string;
  descricao: string;
  data_aplicacao: string;
  prazo: string | null;
  estado: EstadoMedida;
  observacoes: string | null;
  data_actualizacao: string;
  id_ocorrencia: number;
  ocorrencia_tipo: string;
  ocorrencia_gravidade: GravidadeOcorrencia;
  data_ocorrencia: string;
  id_aluno: number;
  aluno_nome: string;
  turma: string;
  turno: string;
}

export interface OcorrenciaAlunoOption {
  id_ocorrencia_aluno: number;
  id_ocorrencia: number;
  ocorrencia_tipo: string;
  ocorrencia_gravidade: GravidadeOcorrencia;
  data_ocorrencia: string;
  id_aluno: number;
  aluno_nome: string;
  turma: string;
  turno: string;
  participacao: string | null;
}

export interface MedidaPayload {
  ocorrenciaAlunoId: number;
  designacao: string;
  descricao: string;
  dataAplicacao: string;
  prazo: string;
  estado: EstadoMedida;
  observacoes: string;
}

export interface MedidasFilters {
  search?: string;
  estado?: string;
}

export const medidasApi = {
  list(filters: MedidasFilters = {}) {
    const params = new URLSearchParams();
    if (filters.search?.trim()) params.set('search', filters.search.trim());
    if (filters.estado && filters.estado !== 'TODOS') params.set('estado', filters.estado);
    const query = params.toString();
    return apiRequest<{ medidas: MedidaItem[] }>(`/medidas${query ? `?${query}` : ''}`);
  },

  envolvidos() {
    return apiRequest<{ envolvidos: OcorrenciaAlunoOption[] }>('/medidas/ocorrencias-alunos');
  },

  create(payload: MedidaPayload) {
    return apiRequest<{ message: string; medida: MedidaItem }>('/medidas', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  update(id: number, payload: MedidaPayload) {
    return apiRequest<{ message: string; medida: MedidaItem }>(`/medidas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  remove(id: number) {
    return apiRequest<{ message: string }>(`/medidas/${id}`, { method: 'DELETE' });
  },
};