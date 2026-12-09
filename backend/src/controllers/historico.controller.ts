import type { Request, Response } from 'express';
import { databasePool } from '../config/database.js';
import { parsePositiveInt } from '../utils/validation.js';

type Gravidade = 'BAIXA' | 'MEDIA' | 'ALTA' | 'MUITO_ALTA';
type Interveniente = 'PROFESSOR' | 'FUNCIONARIO' | 'OUTRO';
type EstadoMedida = 'PENDENTE' | 'EM_CURSO' | 'CUMPRIDA' | 'INCUMPRIDA';

interface AlunoRow {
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

interface OcorrenciaRow {
  id_ocorrencia: number;
  id_ocorrencia_aluno: number;
  data_ocorrencia: string;
  hora_ocorrencia: string;
  local: string;
  tipo: string;
  gravidade: Gravidade;
  descricao: string;
  data_registo: string;
  registado_por: string;
  participacao: string | null;
  observacao: string | null;
}

interface TestemunhaRow {
  id_testemunha: number;
  id_ocorrencia: number;
  nome: string;
  tipo_interveniente: Interveniente;
  funcao: string | null;
  contacto: string | null;
  depoimento: string | null;
}

interface MedidaRow {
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

/** GET /api/alunos/:id/historico — Histórico cronológico individual do aluno (RF10). */
export async function getHistoricoAluno(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) {
    response.status(401).json({ message: 'Inicie sessão para consultar o histórico.' });
    return;
  }

  const alunoId = parsePositiveInt(request.params.id);
  if (!alunoId) {
    response.status(400).json({ message: 'Identificador de aluno inválido.' });
    return;
  }

  const alunoResult = await databasePool.query<AlunoRow>(
    `SELECT a.id_aluno, a.id_turma, t.designacao AS turma_designacao, t.ano_lectivo,
            t.id_turno, tu.designacao AS turno_designacao, cu.nome AS curso_nome,
            cl.designacao AS classe_designacao, a.nome, a.sexo,
            TO_CHAR(a.data_nascimento, 'YYYY-MM-DD') AS data_nascimento, a.endereco, a.estado,
            COALESCE(
              ARRAY_AGG(ta.numero_telefone ORDER BY ta.id_telefone)
                FILTER (WHERE ta.numero_telefone IS NOT NULL),
              '{}'::VARCHAR[]
            ) AS telefones
       FROM aluno a
       JOIN turma t ON t.id_turma = a.id_turma
       JOIN turno tu ON tu.id_turno = t.id_turno
       JOIN curso cu ON cu.id_curso = t.id_curso
       JOIN classe cl ON cl.id_classe = t.id_classe
       LEFT JOIN telefone_aluno ta ON ta.id_aluno = a.id_aluno
      WHERE a.id_aluno = $1
      GROUP BY a.id_aluno, t.id_turma, t.designacao, t.ano_lectivo, t.id_turno,
               tu.designacao, cu.nome, cl.designacao`,
    [alunoId],
  );

  const aluno = alunoResult.rows[0];
  if (!aluno) {
    response.status(404).json({ message: 'Aluno não encontrado.' });
    return;
  }
  if (user.role === 'COORDENADOR' && aluno.id_turno !== user.shiftId) {
    response.status(403).json({ message: 'Não pode consultar o histórico de alunos de outro turno.' });
    return;
  }

  const ocorrenciasResult = await databasePool.query<OcorrenciaRow>(
    `SELECT o.id_ocorrencia, oa.id_ocorrencia_aluno,
            TO_CHAR(o.data_ocorrencia, 'YYYY-MM-DD') AS data_ocorrencia,
            TO_CHAR(o.hora_ocorrencia, 'HH24:MI') AS hora_ocorrencia,
            o.local, o.tipo, o.gravidade, o.descricao,
            o.data_registo::TEXT AS data_registo, u.nome AS registado_por,
            oa.participacao, oa.observacao
       FROM ocorrencia_aluno oa
       JOIN ocorrencia o ON o.id_ocorrencia = oa.id_ocorrencia
       JOIN utilizador u ON u.id_utilizador = o.id_utilizador
      WHERE oa.id_aluno = $1
      ORDER BY o.data_ocorrencia DESC, o.hora_ocorrencia DESC, o.id_ocorrencia DESC`,
    [alunoId],
  );
  const ocorrencias = ocorrenciasResult.rows;
  const ocorrenciaIds = ocorrencias.map((row) => row.id_ocorrencia);
  const vinculoIds = ocorrencias.map((row) => row.id_ocorrencia_aluno);

  const [testemunhasResult, medidasResult] = await Promise.all([
    ocorrenciaIds.length > 0
      ? databasePool.query<TestemunhaRow>(
          `SELECT id_testemunha, id_ocorrencia, nome, tipo_interveniente, funcao, contacto, depoimento
             FROM ocorrencia_testemunha
            WHERE id_ocorrencia = ANY($1::INT[])
            ORDER BY id_testemunha ASC`,
          [ocorrenciaIds],
        )
      : Promise.resolve({ rows: [] as TestemunhaRow[] }),
    vinculoIds.length > 0
      ? databasePool.query<MedidaRow>(
          `SELECT id_medida, id_ocorrencia_aluno, designacao, descricao,
                  TO_CHAR(data_aplicacao, 'YYYY-MM-DD') AS data_aplicacao,
                  TO_CHAR(prazo, 'YYYY-MM-DD') AS prazo, estado, observacoes,
                  data_actualizacao::TEXT AS data_actualizacao
             FROM medida
            WHERE id_ocorrencia_aluno = ANY($1::INT[])
            ORDER BY data_aplicacao DESC, id_medida DESC`,
          [vinculoIds],
        )
      : Promise.resolve({ rows: [] as MedidaRow[] }),
  ]);

  const testemunhasPorOcorrencia = groupBy(testemunhasResult.rows, (row) => row.id_ocorrencia);
  const medidasPorVinculo = groupBy(medidasResult.rows, (row) => row.id_ocorrencia_aluno);
  const medidas = medidasResult.rows;

  response.status(200).json({
    aluno,
    resumo: {
      total_ocorrencias: ocorrencias.length,
      total_medidas: medidas.length,
      medidas_pendentes: medidas.filter((m) => m.estado === 'PENDENTE').length,
      medidas_em_curso: medidas.filter((m) => m.estado === 'EM_CURSO').length,
      medidas_cumpridas: medidas.filter((m) => m.estado === 'CUMPRIDA').length,
      medidas_incumpridas: medidas.filter((m) => m.estado === 'INCUMPRIDA').length,
    },
    historico: ocorrencias.map((item) => ({
      ...item,
      testemunhas: testemunhasPorOcorrencia.get(item.id_ocorrencia) ?? [],
      medidas: medidasPorVinculo.get(item.id_ocorrencia_aluno) ?? [],
    })),
  });
}

function groupBy<T>(rows: T[], key: (row: T) => number): Map<number, T[]> {
  const groups = new Map<number, T[]>();
  for (const row of rows) {
    const k = key(row);
    groups.set(k, [...(groups.get(k) ?? []), row]);
  }
  return groups;
}
