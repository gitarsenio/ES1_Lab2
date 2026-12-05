import { apiRequest } from '../api';
import type { Student } from '../api';

export type GravidadeOcorrencia = 'BAIXA' | 'MEDIA' | 'ALTA' | 'MUITO_ALTA';
export type TipoTestemunha = 'PROFESSOR' | 'FUNCIONARIO' | 'OUTRO';
export interface OcorrenciaAlunoInput { idAluno: number; participacao: string; observacao: string; }
export interface TestemunhaInput { nome: string; tipoInterveniente: TipoTestemunha; funcao: string; contacto: string; depoimento: string; }
export interface OcorrenciaPayload { dataOcorrencia: string; horaOcorrencia: string; local: string; tipo: string; gravidade: GravidadeOcorrencia; descricao: string; alunos: OcorrenciaAlunoInput[]; testemunhas: TestemunhaInput[]; }
export interface OcorrenciaAlunoItem extends Student { participacao: string | null; observacao: string | null; }
export interface TestemunhaItem { id_testemunha: number; nome: string; tipo_interveniente: TipoTestemunha; funcao: string | null; contacto: string | null; depoimento: string | null; }
export interface OcorrenciaItem { id_ocorrencia: number; data_ocorrencia: string; hora_ocorrencia: string; local: string; tipo: string; gravidade: GravidadeOcorrencia; descricao: string; data_registo: string; registado_por: string; alunos: OcorrenciaAlunoItem[]; testemunhas: TestemunhaItem[]; }
export const ocorrenciasApi = {
  list(search = '') { const params = new URLSearchParams(); if (search.trim()) params.set('search', search.trim()); const query = params.toString(); return apiRequest<{ ocorrencias: OcorrenciaItem[] }>(`/ocorrencias${query ? `?${query}` : ''}`); },
  create(payload: OcorrenciaPayload) { return apiRequest<{ message: string; ocorrencia: OcorrenciaItem }>('/ocorrencias', { method: 'POST', body: JSON.stringify(payload) }); },
};
