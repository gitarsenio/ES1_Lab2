import { apiRequest } from '../api';
import type { EstadoMedida, GravidadeOcorrencia } from './alunosApi';

export interface MedidaAVencer {
  id_medida: number;
  designacao: string;
  aluno_nome: string;
  turma: string;
  prazo: string;
  estado: EstadoMedida;
  dias_restantes: number;
}

export interface OcorrenciaRecente {
  id_ocorrencia: number;
  data_ocorrencia: string;
  hora_ocorrencia: string;
  tipo: string;
  local: string;
  gravidade: GravidadeOcorrencia;
  total_alunos: number;
}

export interface PainelResumo {
  totais: { alunosActivos: number; turmas: number; ocorrenciasUltimos30Dias: number };
  medidasPorEstado: Record<EstadoMedida, number>;
  medidasAVencer: MedidaAVencer[];
  ultimasOcorrencias: OcorrenciaRecente[];
  diasAvisoPrazo: number;
}

export const painelApi = {
  resumo: () => apiRequest<PainelResumo>('/painel/resumo'),
};
