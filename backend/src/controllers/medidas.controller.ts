import type { Request, Response } from 'express';
import { databasePool } from '../config/database.js';

const MEDIDA_STATES = ['PENDENTE', 'EM_CURSO', 'CUMPRIDA', 'INCUMPRIDA'] as const;
type MedidaState = typeof MEDIDA_STATES[number];

type MedidaInput = {
  ocorrenciaAlunoId: number;
  designacao: string;
  descricao: string;
  dataAplicacao: string;
  prazo: string | null;
  estado: MedidaState;
  observacoes: string | null;
};

type RequestWithRole = Request & { authUser: NonNullable<Request['authUser']> };

function isCoordinator(request: Request): boolean {
  return request.authUser?.role === 'COORDENADOR';
}

function parsePositiveInt(value: unknown): number | null {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function parseInput(body: unknown): { input?: MedidaInput; error?: string } {
  if (!body || typeof body !== 'object') return { error: 'Envie os dados da medida.' };
  const value = body as Record<string, unknown>;

  const ocorrenciaAlunoId = parsePositiveInt(value.ocorrenciaAlunoId);
  const designacao = typeof value.designacao === 'string' ? value.designacao.trim() : '';
  const descricao = typeof value.descricao === 'string' ? value.descricao.trim() : '';
  const dataAplicacao = typeof value.dataAplicacao === 'string' ? value.dataAplicacao : '';
  const rawPrazo = typeof value.prazo === 'string' ? value.prazo.trim() : '';
  const estado = value.estado;
  const rawObservacoes = typeof value.observacoes === 'string' ? value.observacoes.trim() : '';

  if (!ocorrenciaAlunoId) return { error: 'Seleccione o aluno envolvido na ocorrência.' };
  if (!designacao || designacao.length > 120) {
    return { error: 'A designação da medida é obrigatória e deve ter até 120 caracteres.' };
  }
  if (!descricao) return { error: 'A descrição da medida é obrigatória.' };
  if (!isValidIsoDate(dataAplicacao)) {
    return { error: 'Introduza uma data de aplicação válida.' };
  }
  if (rawPrazo && !isValidIsoDate(rawPrazo)) {
    return { error: 'Introduza uma data de prazo válida.' };
  }
  if (rawPrazo && rawPrazo < dataAplicacao) {
    return { error: 'O prazo não pode ser anterior à data de aplicação.' };
  }
  if (!MEDIDA_STATES.includes(estado as MedidaState)) {
    return { error: 'Seleccione um estado válido para a medida.' };
  }

  return {
    input: {
      ocorrenciaAlunoId,
      designacao,
      descricao,
      dataAplicacao,
      prazo: rawPrazo || null,
      estado: estado as MedidaState,
      observacoes: rawObservacoes || null,
    },
  };
}

async function fetchMedida(medidaId: number) {
  const result = await databasePool.query(
    `SELECT
        m.id_medida,
        m.id_ocorrencia_aluno,
        m.designacao,
        m.descricao,
        to_char(m.data_aplicacao, 'YYYY-MM-DD') AS data_aplicacao,
        to_char(m.prazo, 'YYYY-MM-DD') AS prazo,
        m.estado,
        m.observacoes,
        m.data_actualizacao::TEXT AS data_actualizacao,
        oa.id_ocorrencia,
        o.tipo AS ocorrencia_tipo,
        o.gravidade AS ocorrencia_gravidade,
        to_char(o.data_ocorrencia, 'YYYY-MM-DD') AS data_ocorrencia,
        a.id_aluno,
        a.nome AS aluno_nome,
        t.designacao AS turma,
        tu.designacao AS turno
      FROM medida m
      JOIN ocorrencia_aluno oa ON oa.id_ocorrencia_aluno = m.id_ocorrencia_aluno
      JOIN ocorrencia o ON o.id_ocorrencia = oa.id_ocorrencia
      JOIN aluno a ON a.id_aluno = oa.id_aluno
      JOIN turma t ON t.id_turma = a.id_turma
      JOIN turno tu ON tu.id_turno = t.id_turno
     WHERE m.id_medida = $1`,
    [medidaId],
  );
  return result.rows[0];
}

/** GET /api/medidas — Lista medidas aplicadas com filtros (RF09). */
export async function listMedidas(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) {
    response.status(401).json({ message: 'Inicie sessão para consultar as medidas.' });
    return;
  }

  const clauses: string[] = [];
  const values: unknown[] = [];
  const add = (value: unknown): string => {
    values.push(value);
    return `$${values.length}`;
  };

  if (isCoordinator(request)) {
    clauses.push(`t.id_turno = ${add(user.shiftId)}`);
  }

  const search = typeof request.query.search === 'string' ? request.query.search.trim().slice(0, 100) : '';
  if (search) {
    const param = add(`%${search}%`);
    clauses.push(`(a.nome ILIKE ${param} OR m.designacao ILIKE ${param} OR o.tipo ILIKE ${param})`);
  }

  const state = request.query.estado;
  if (typeof state === 'string' && state !== 'TODOS') {
    if (!MEDIDA_STATES.includes(state as MedidaState)) {
      response.status(400).json({ message: 'O filtro de estado é inválido.' });
      return;
    }
    clauses.push(`m.estado = ${add(state)}`);
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const result = await databasePool.query(
    `SELECT
        m.id_medida,
        m.id_ocorrencia_aluno,
        m.designacao,
        m.descricao,
        to_char(m.data_aplicacao, 'YYYY-MM-DD') AS data_aplicacao,
        to_char(m.prazo, 'YYYY-MM-DD') AS prazo,
        m.estado,
        m.observacoes,
        m.data_actualizacao::TEXT AS data_actualizacao,
        oa.id_ocorrencia,
        o.tipo AS ocorrencia_tipo,
        o.gravidade AS ocorrencia_gravidade,
        to_char(o.data_ocorrencia, 'YYYY-MM-DD') AS data_ocorrencia,
        a.id_aluno,
        a.nome AS aluno_nome,
        t.designacao AS turma,
        tu.designacao AS turno
      FROM medida m
      JOIN ocorrencia_aluno oa ON oa.id_ocorrencia_aluno = m.id_ocorrencia_aluno
      JOIN ocorrencia o ON o.id_ocorrencia = oa.id_ocorrencia
      JOIN aluno a ON a.id_aluno = oa.id_aluno
      JOIN turma t ON t.id_turma = a.id_turma
      JOIN turno tu ON tu.id_turno = t.id_turno
      ${where}
     ORDER BY
       CASE m.estado
         WHEN 'INCUMPRIDA' THEN 1
         WHEN 'PENDENTE' THEN 2
         WHEN 'EM_CURSO' THEN 3
         WHEN 'CUMPRIDA' THEN 4
       END,
       m.prazo ASC NULLS LAST,
       m.data_aplicacao DESC,
       m.id_medida DESC`,
    values,
  );

  response.json({ medidas: result.rows });
}

/** GET /api/medidas/ocorrencias-alunos — Lista alunos envolvidos em ocorrências para aplicar medida (RF08). */
export async function listOcorrenciasAlunos(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) {
    response.status(401).json({ message: 'Inicie sessão para consultar os envolvidos.' });
    return;
  }

  const values: unknown[] = [];
  let where = '';
  if (isCoordinator(request)) {
    values.push(user.shiftId);
    where = 'WHERE t.id_turno = $1';
  }

  const result = await databasePool.query(
    `SELECT
        oa.id_ocorrencia_aluno,
        oa.id_ocorrencia,
        o.tipo AS ocorrencia_tipo,
        o.gravidade AS ocorrencia_gravidade,
        to_char(o.data_ocorrencia, 'YYYY-MM-DD') AS data_ocorrencia,
        a.id_aluno,
        a.nome AS aluno_nome,
        t.designacao AS turma,
        tu.designacao AS turno,
        oa.participacao
      FROM ocorrencia_aluno oa
      JOIN ocorrencia o ON o.id_ocorrencia = oa.id_ocorrencia
      JOIN aluno a ON a.id_aluno = oa.id_aluno
      JOIN turma t ON t.id_turma = a.id_turma
      JOIN turno tu ON tu.id_turno = t.id_turno
      ${where}
     ORDER BY o.data_ocorrencia DESC, oa.id_ocorrencia DESC, a.nome ASC`,
    values,
  );

  response.json({ envolvidos: result.rows });
}

/** POST /api/medidas — Aplica uma nova medida a um aluno envolvido numa ocorrência (RF08). */
export async function createMedida(request: Request, response: Response): Promise<void> {
  const parsed = parseInput(request.body);
  if (!parsed.input) {
    response.status(400).json({ message: parsed.error });
    return;
  }

  const user = (request as RequestWithRole).authUser;
  const client = await databasePool.connect();

  try {
    await client.query('BEGIN');

    const linkResult = await client.query<{ id_turno: number }>(
      `SELECT t.id_turno
         FROM ocorrencia_aluno oa
         JOIN aluno a ON a.id_aluno = oa.id_aluno
         JOIN turma t ON t.id_turma = a.id_turma
        WHERE oa.id_ocorrencia_aluno = $1`,
      [parsed.input.ocorrenciaAlunoId],
    );

    if (!linkResult.rows[0]) {
      await client.query('ROLLBACK');
      response.status(404).json({ message: 'Registo de aluno na ocorrência não encontrado.' });
      return;
    }

    if (user.role === 'COORDENADOR' && linkResult.rows[0].id_turno !== user.shiftId) {
      await client.query('ROLLBACK');
      response.status(403).json({ message: 'Não pode aplicar medidas a alunos de outro turno.' });
      return;
    }

    const inserted = await client.query<{ id_medida: number }>(
      `INSERT INTO medida (
         id_ocorrencia_aluno, designacao, descricao, data_aplicacao, prazo, estado, observacoes
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id_medida`,
      [
        parsed.input.ocorrenciaAlunoId,
        parsed.input.designacao,
        parsed.input.descricao,
        parsed.input.dataAplicacao,
        parsed.input.prazo,
        parsed.input.estado,
        parsed.input.observacoes,
      ],
    );

    await client.query('COMMIT');
    const medida = await fetchMedida(inserted.rows[0].id_medida);
    response.status(201).json({ message: 'Medida aplicada com sucesso.', medida });
  } catch (error: unknown) {
    await client.query('ROLLBACK').catch(() => undefined);
    if (typeof error === 'object' && error !== null && 'code' in error && (error as { code?: string }).code === '23505') {
      response.status(409).json({ message: 'Já existe uma medida com essa designação para este aluno nesta ocorrência.' });
      return;
    }
    throw error;
  } finally {
    client.release();
  }
}

/** PUT /api/medidas/:id — Actualiza dados, estado e acompanhamento de cumprimento da medida (RF09). */
export async function updateMedida(request: Request, response: Response): Promise<void> {
  const medidaId = parsePositiveInt(request.params.id);
  if (!medidaId) {
    response.status(400).json({ message: 'Identificador de medida inválido.' });
    return;
  }

  const parsed = parseInput(request.body);
  if (!parsed.input) {
    response.status(400).json({ message: parsed.error });
    return;
  }

  const user = (request as RequestWithRole).authUser;
  const client = await databasePool.connect();

  try {
    await client.query('BEGIN');

    const current = await client.query<{ id_turno: number }>(
      `SELECT t.id_turno
         FROM medida m
         JOIN ocorrencia_aluno oa ON oa.id_ocorrencia_aluno = m.id_ocorrencia_aluno
         JOIN aluno a ON a.id_aluno = oa.id_aluno
         JOIN turma t ON t.id_turma = a.id_turma
        WHERE m.id_medida = $1
        FOR UPDATE OF m`,
      [medidaId],
    );

    if (!current.rows[0]) {
      await client.query('ROLLBACK');
      response.status(404).json({ message: 'Medida não encontrada.' });
      return;
    }

    if (user.role === 'COORDENADOR' && current.rows[0].id_turno !== user.shiftId) {
      await client.query('ROLLBACK');
      response.status(403).json({ message: 'Não pode actualizar medidas de outro turno.' });
      return;
    }

    const targetLink = await client.query<{ id_turno: number }>(
      `SELECT t.id_turno
         FROM ocorrencia_aluno oa
         JOIN aluno a ON a.id_aluno = oa.id_aluno
         JOIN turma t ON t.id_turma = a.id_turma
        WHERE oa.id_ocorrencia_aluno = $1`,
      [parsed.input.ocorrenciaAlunoId],
    );

    if (!targetLink.rows[0]) {
      await client.query('ROLLBACK');
      response.status(404).json({ message: 'Registo de aluno na ocorrência não encontrado.' });
      return;
    }

    if (user.role === 'COORDENADOR' && targetLink.rows[0].id_turno !== user.shiftId) {
      await client.query('ROLLBACK');
      response.status(403).json({ message: 'Não pode associar a medida a um aluno de outro turno.' });
      return;
    }

    await client.query(
      `UPDATE medida
          SET id_ocorrencia_aluno = $1,
              designacao = $2,
              descricao = $3,
              data_aplicacao = $4,
              prazo = $5,
              estado = $6,
              observacoes = $7,
              data_actualizacao = CURRENT_TIMESTAMP
        WHERE id_medida = $8`,
      [
        parsed.input.ocorrenciaAlunoId,
        parsed.input.designacao,
        parsed.input.descricao,
        parsed.input.dataAplicacao,
        parsed.input.prazo,
        parsed.input.estado,
        parsed.input.observacoes,
        medidaId,
      ],
    );

    await client.query('COMMIT');
    const medida = await fetchMedida(medidaId);
    response.json({ message: 'Acompanhamento da medida actualizado com sucesso.', medida });
  } catch (error: unknown) {
    await client.query('ROLLBACK').catch(() => undefined);
    if (typeof error === 'object' && error !== null && 'code' in error && (error as { code?: string }).code === '23505') {
      response.status(409).json({ message: 'Já existe uma medida com essa designação para este aluno nesta ocorrência.' });
      return;
    }
    throw error;
  } finally {
    client.release();
  }
}

/** DELETE /api/medidas/:id — Remove uma medida (RF08/RF09). */
export async function deleteMedida(request: Request, response: Response): Promise<void> {
  const medidaId = parsePositiveInt(request.params.id);
  if (!medidaId) {
    response.status(400).json({ message: 'Identificador de medida inválido.' });
    return;
  }

  const user = (request as RequestWithRole).authUser;
  const client = await databasePool.connect();

  try {
    await client.query('BEGIN');

    const current = await client.query<{ id_turno: number }>(
      `SELECT t.id_turno
         FROM medida m
         JOIN ocorrencia_aluno oa ON oa.id_ocorrencia_aluno = m.id_ocorrencia_aluno
         JOIN aluno a ON a.id_aluno = oa.id_aluno
         JOIN turma t ON t.id_turma = a.id_turma
        WHERE m.id_medida = $1
        FOR UPDATE OF m`,
      [medidaId],
    );

    if (!current.rows[0]) {
      await client.query('ROLLBACK');
      response.status(404).json({ message: 'Medida não encontrada.' });
      return;
    }

    if (user.role === 'COORDENADOR' && current.rows[0].id_turno !== user.shiftId) {
      await client.query('ROLLBACK');
      response.status(403).json({ message: 'Não pode remover medidas de outro turno.' });
      return;
    }

    await client.query('DELETE FROM medida WHERE id_medida = $1', [medidaId]);
    await client.query('COMMIT');
    response.json({ message: 'Medida removida com sucesso.' });
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}
