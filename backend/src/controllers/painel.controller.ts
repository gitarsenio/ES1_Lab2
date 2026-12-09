import type { Request, Response } from 'express';
import { databasePool } from '../config/database.js';

const ESTADOS_MEDIDA = ['PENDENTE', 'EM_CURSO', 'CUMPRIDA', 'INCUMPRIDA'] as const;
const DIAS_AVISO_PRAZO = 7;

/** GET /api/painel/resumo — Indicadores e medidas próximas do prazo, filtrados pelo perfil (RF14/RF15). */
export async function getResumoPainel(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) {
    response.status(401).json({ message: 'Inicie sessão para consultar o painel.' });
    return;
  }
  const isCoordinator = user.role === 'COORDENADOR';
  if (isCoordinator && user.shiftId === null) {
    response.status(403).json({ message: 'O coordenador não tem um turno associado.' });
    return;
  }

  const turnoValues: unknown[] = isCoordinator ? [user.shiftId] : [];
  const turnoFilter = isCoordinator ? 'AND t.id_turno = $1' : '';
  const ocorrenciaVisivel = isCoordinator
    ? `NOT EXISTS (
         SELECT 1 FROM ocorrencia_aluno ox
           JOIN aluno ax ON ax.id_aluno = ox.id_aluno
           JOIN turma tx ON tx.id_turma = ax.id_turma
          WHERE ox.id_ocorrencia = o.id_ocorrencia AND tx.id_turno <> $1)`
    : 'TRUE';

  const [alunos, turmas, ocorrenciasRecentes, medidasPorEstado, medidasAVencer, ultimasOcorrencias] = await Promise.all([
    databasePool.query<{ total: number }>(
      `SELECT COUNT(*)::INT AS total FROM aluno a JOIN turma t ON t.id_turma = a.id_turma
        WHERE a.estado = 'ACTIVO' ${turnoFilter}`,
      turnoValues,
    ),
    databasePool.query<{ total: number }>(
      `SELECT COUNT(*)::INT AS total FROM turma t WHERE TRUE ${turnoFilter}`,
      turnoValues,
    ),
    databasePool.query<{ total: number }>(
      `SELECT COUNT(*)::INT AS total FROM ocorrencia o
        WHERE o.data_ocorrencia >= CURRENT_DATE - INTERVAL '30 days' AND ${ocorrenciaVisivel}`,
      turnoValues,
    ),
    databasePool.query<{ estado: string; total: number }>(
      `SELECT m.estado, COUNT(*)::INT AS total
         FROM medida m
         JOIN ocorrencia_aluno oa ON oa.id_ocorrencia_aluno = m.id_ocorrencia_aluno
         JOIN aluno a ON a.id_aluno = oa.id_aluno
         JOIN turma t ON t.id_turma = a.id_turma
        WHERE TRUE ${turnoFilter}
        GROUP BY m.estado`,
      turnoValues,
    ),
    databasePool.query<{
      id_medida: number; designacao: string; aluno_nome: string; turma: string;
      prazo: string; estado: string; dias_restantes: number;
    }>(
      `SELECT m.id_medida, m.designacao, a.nome AS aluno_nome, t.designacao AS turma,
              TO_CHAR(m.prazo, 'YYYY-MM-DD') AS prazo, m.estado,
              (m.prazo - CURRENT_DATE)::INT AS dias_restantes
         FROM medida m
         JOIN ocorrencia_aluno oa ON oa.id_ocorrencia_aluno = m.id_ocorrencia_aluno
         JOIN aluno a ON a.id_aluno = oa.id_aluno
         JOIN turma t ON t.id_turma = a.id_turma
        WHERE m.estado IN ('PENDENTE', 'EM_CURSO')
          AND m.prazo <= CURRENT_DATE + $${turnoValues.length + 1}::INT
          ${turnoFilter}
        ORDER BY m.prazo ASC, m.id_medida ASC
        LIMIT 10`,
      [...turnoValues, DIAS_AVISO_PRAZO],
    ),
    databasePool.query<{
      id_ocorrencia: number; data_ocorrencia: string; hora_ocorrencia: string;
      tipo: string; local: string; gravidade: string; total_alunos: number;
    }>(
      `SELECT o.id_ocorrencia, TO_CHAR(o.data_ocorrencia, 'YYYY-MM-DD') AS data_ocorrencia,
              TO_CHAR(o.hora_ocorrencia, 'HH24:MI') AS hora_ocorrencia,
              o.tipo, o.local, o.gravidade,
              (SELECT COUNT(*)::INT FROM ocorrencia_aluno oa WHERE oa.id_ocorrencia = o.id_ocorrencia) AS total_alunos
         FROM ocorrencia o
        WHERE ${ocorrenciaVisivel}
        ORDER BY o.data_ocorrencia DESC, o.hora_ocorrencia DESC, o.id_ocorrencia DESC
        LIMIT 5`,
      turnoValues,
    ),
  ]);

  const estados = Object.fromEntries(ESTADOS_MEDIDA.map((estado) => [estado, 0])) as Record<string, number>;
  for (const row of medidasPorEstado.rows) estados[row.estado] = row.total;

  response.json({
    totais: {
      alunosActivos: alunos.rows[0]?.total ?? 0,
      turmas: turmas.rows[0]?.total ?? 0,
      ocorrenciasUltimos30Dias: ocorrenciasRecentes.rows[0]?.total ?? 0,
    },
    medidasPorEstado: estados,
    medidasAVencer: medidasAVencer.rows,
    ultimasOcorrencias: ultimasOcorrencias.rows,
    diasAvisoPrazo: DIAS_AVISO_PRAZO,
  });
}
