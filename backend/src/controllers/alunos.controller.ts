import type { Request, Response } from 'express';
import type { PoolClient } from 'pg';
<<<<<<< HEAD
import { parsePositiveInt } from '../utils/validation.js';
import { databasePool } from '../config/database.js';
import { errorCode } from '../utils/validation.js';
=======
import { databasePool } from '../config/database.js';
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

const STUDENT_STATES = ['ACTIVO', 'INACTIVO', 'TRANSFERIDO'] as const;
type StudentState = typeof STUDENT_STATES[number];
type StudentInput = {
  nome: string;
  sexo: 'M' | 'F';
  dataNascimento: string;
  endereco: string | null;
  estado: StudentState;
  turmaId: number;
  telefones: string[];
};
type RequestWithRole = Request & { authUser: NonNullable<Request['authUser']> };

function isCoordinator(request: Request): boolean {
  return request.authUser?.role === 'COORDENADOR';
}

<<<<<<< HEAD
=======
function parsePositiveInt(value: unknown): number | null {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

function parseInput(body: unknown): { input?: StudentInput; error?: string } {
  if (!body || typeof body !== 'object') return { error: 'Envie os dados do aluno.' };
  const value = body as Record<string, unknown>;
  const nome = typeof value.nome === 'string' ? value.nome.trim() : '';
  const sexo = value.sexo;
  const dataNascimento = typeof value.dataNascimento === 'string' ? value.dataNascimento : '';
  const enderecoText = typeof value.endereco === 'string' ? value.endereco.trim() : '';
  const estado = value.estado;
  const turmaId = parsePositiveInt(value.turmaId);
  const rawPhones = Array.isArray(value.telefones) ? value.telefones : [];

  if (!nome || nome.length > 120) return { error: 'O nome é obrigatório e deve ter até 120 caracteres.' };
  if (sexo !== 'M' && sexo !== 'F') return { error: 'Seleccione o sexo do aluno.' };
  const parsedBirthDate = new Date(`${dataNascimento}T00:00:00.000Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dataNascimento) || Number.isNaN(parsedBirthDate.getTime()) || parsedBirthDate.toISOString().slice(0, 10) !== dataNascimento) {
    return { error: 'Introduza uma data de nascimento válida.' };
  }
  if (dataNascimento > new Date().toISOString().slice(0, 10)) return { error: 'A data de nascimento não pode estar no futuro.' };
  if (enderecoText.length > 255) return { error: 'O endereço deve ter até 255 caracteres.' };
  if (!STUDENT_STATES.includes(estado as StudentState)) return { error: 'Seleccione um estado válido.' };
  if (!turmaId) return { error: 'Seleccione uma turma válida.' };
  if (rawPhones.length > 5 || rawPhones.some((phone) => typeof phone !== 'string')) {
    return { error: 'Pode indicar até cinco números de telefone.' };
  }
  const telefones = [...new Set(rawPhones.map((phone) => (phone as string).trim()).filter(Boolean))];
  if (telefones.some((phone) => phone.length > 20 || !/^[+0-9()\-\s.]+$/.test(phone))) {
    return { error: 'Verifique os números de telefone. Cada número deve ter até 20 caracteres.' };
  }

  return { input: { nome, sexo, dataNascimento, endereco: enderecoText || null, estado: estado as StudentState, turmaId, telefones } };
}

async function getClassShift(client: PoolClient, turmaId: number): Promise<number | null> {
  const result = await client.query<{ id_turno: number }>('SELECT id_turno FROM turma WHERE id_turma = $1', [turmaId]);
  return result.rows[0]?.id_turno ?? null;
}

async function fetchStudent(studentId: number) {
  const result = await databasePool.query(
    `SELECT a.id_aluno, a.nome, a.sexo, to_char(a.data_nascimento, 'YYYY-MM-DD') AS data_nascimento,
            a.endereco, a.estado, a.id_turma, t.designacao AS turma,
            tu.designacao AS turno,
            COALESCE((SELECT json_agg(ta.numero_telefone ORDER BY ta.id_telefone)
                        FROM telefone_aluno ta WHERE ta.id_aluno = a.id_aluno), '[]'::json) AS telefones
       FROM aluno a
       JOIN turma t ON t.id_turma = a.id_turma
       JOIN turno tu ON tu.id_turno = t.id_turno
      WHERE a.id_aluno = $1`,
    [studentId],
  );
  return result.rows[0];
}

export async function listAlunos(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) { response.status(401).json({ message: 'Inicie sessão para consultar os alunos.' }); return; }

  const clauses: string[] = [];
  const values: unknown[] = [];
  const add = (value: unknown): string => { values.push(value); return `$${values.length}`; };

  if (isCoordinator(request)) clauses.push(`t.id_turno = ${add(user.shiftId)}`);

  const search = typeof request.query.search === 'string' ? request.query.search.trim().slice(0, 100) : '';
  if (search) {
    const parameter = add(`%${search}%`);
    clauses.push(`(a.nome ILIKE ${parameter} OR EXISTS (
      SELECT 1 FROM telefone_aluno tx WHERE tx.id_aluno = a.id_aluno AND tx.numero_telefone ILIKE ${parameter}
    ))`);
  }

  const classFilter = request.query.turmaId;
  if (classFilter !== undefined && classFilter !== '') {
    const turmaId = parsePositiveInt(classFilter);
    if (!turmaId) { response.status(400).json({ message: 'O filtro de turma é inválido.' }); return; }
    const classResult = await databasePool.query<{ id_turno: number }>('SELECT id_turno FROM turma WHERE id_turma = $1', [turmaId]);
    if (!classResult.rows[0]) { response.status(404).json({ message: 'Turma não encontrada.' }); return; }
    if (isCoordinator(request) && classResult.rows[0].id_turno !== user.shiftId) {
      response.status(403).json({ message: 'Não pode consultar alunos de uma turma de outro turno.' }); return;
    }
    clauses.push(`a.id_turma = ${add(turmaId)}`);
  }

  const state = request.query.estado;
  if (typeof state === 'string' && state !== 'TODOS') {
    if (!STUDENT_STATES.includes(state as StudentState)) { response.status(400).json({ message: 'O filtro de estado é inválido.' }); return; }
    clauses.push(`a.estado = ${add(state)}`);
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const result = await databasePool.query(
    `SELECT a.id_aluno, a.nome, a.sexo, to_char(a.data_nascimento, 'YYYY-MM-DD') AS data_nascimento,
            a.endereco, a.estado, a.id_turma, t.designacao AS turma,
            tu.designacao AS turno,
            COALESCE((SELECT json_agg(ta.numero_telefone ORDER BY ta.id_telefone)
                        FROM telefone_aluno ta WHERE ta.id_aluno = a.id_aluno), '[]'::json) AS telefones
       FROM aluno a
       JOIN turma t ON t.id_turma = a.id_turma
       JOIN turno tu ON tu.id_turno = t.id_turno
       ${where}
      ORDER BY a.nome ASC, a.id_aluno ASC`,
    values,
  );
  response.json({ alunos: result.rows });
}

<<<<<<< HEAD
=======
export async function listTurmas(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) { response.status(401).json({ message: 'Inicie sessão para consultar as turmas.' }); return; }
  const values: unknown[] = [];
  let where = '';
  if (isCoordinator(request)) { values.push(user.shiftId); where = 'WHERE t.id_turno = $1'; }
  const result = await databasePool.query(
    `SELECT t.id_turma, t.designacao, t.ano_lectivo, tu.designacao AS turno
       FROM turma t JOIN turno tu ON tu.id_turno = t.id_turno
       ${where}
      ORDER BY tu.id_turno, t.designacao`,
    values,
  );
  response.json({ turmas: result.rows });
}
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

export async function createAluno(request: Request, response: Response): Promise<void> {
  const parsed = parseInput(request.body);
  if (!parsed.input) { response.status(400).json({ message: parsed.error }); return; }
  const user = (request as RequestWithRole).authUser;
  const client = await databasePool.connect();
  try {
    await client.query('BEGIN');
    const targetShift = await getClassShift(client, parsed.input.turmaId);
    if (targetShift === null) {
      await client.query('ROLLBACK');
      response.status(404).json({ message: 'Turma não encontrada.' });
      return;
    }
    if (user.role === 'COORDENADOR' && targetShift !== user.shiftId) {
      await client.query('ROLLBACK');
      response.status(403).json({ message: 'Não pode registar alunos numa turma de outro turno.' });
      return;
    }
    const inserted = await client.query<{ id_aluno: number }>(
      `INSERT INTO aluno (id_turma, nome, sexo, data_nascimento, endereco, estado)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id_aluno`,
      [parsed.input.turmaId, parsed.input.nome, parsed.input.sexo, parsed.input.dataNascimento, parsed.input.endereco, parsed.input.estado],
    );
    const id = inserted.rows[0].id_aluno;
    for (const phone of parsed.input.telefones) {
      await client.query('INSERT INTO telefone_aluno (id_aluno, numero_telefone) VALUES ($1, $2)', [id, phone]);
    }
    await client.query('COMMIT');
    response.status(201).json({ message: 'Aluno registado com sucesso.', aluno: await fetchStudent(id) });
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally { client.release(); }
}

export async function updateAluno(request: Request, response: Response): Promise<void> {
  const studentId = parsePositiveInt(request.params.id);
  if (!studentId) { response.status(400).json({ message: 'Identificador de aluno inválido.' }); return; }
  const parsed = parseInput(request.body);
  if (!parsed.input) { response.status(400).json({ message: parsed.error }); return; }
  const user = (request as RequestWithRole).authUser;
  const client = await databasePool.connect();
  try {
    await client.query('BEGIN');
    const current = await client.query<{ id_turno: number }>(
      `SELECT t.id_turno FROM aluno a JOIN turma t ON t.id_turma = a.id_turma WHERE a.id_aluno = $1 FOR UPDATE OF a`,
      [studentId],
    );
    if (!current.rows[0]) {
      await client.query('ROLLBACK'); response.status(404).json({ message: 'Aluno não encontrado.' }); return;
    }
    if (user.role === 'COORDENADOR' && current.rows[0].id_turno !== user.shiftId) {
      await client.query('ROLLBACK'); response.status(403).json({ message: 'Não pode editar um aluno de outro turno.' }); return;
    }
    const targetShift = await getClassShift(client, parsed.input.turmaId);
    if (targetShift === null) {
      await client.query('ROLLBACK'); response.status(404).json({ message: 'Turma não encontrada.' }); return;
    }
    if (user.role === 'COORDENADOR' && targetShift !== user.shiftId) {
      await client.query('ROLLBACK'); response.status(403).json({ message: 'Não pode transferir um aluno para uma turma de outro turno.' }); return;
    }
    await client.query(
      `UPDATE aluno SET id_turma = $1, nome = $2, sexo = $3, data_nascimento = $4, endereco = $5, estado = $6
        WHERE id_aluno = $7`,
      [parsed.input.turmaId, parsed.input.nome, parsed.input.sexo, parsed.input.dataNascimento, parsed.input.endereco, parsed.input.estado, studentId],
    );
    await client.query('DELETE FROM telefone_aluno WHERE id_aluno = $1', [studentId]);
    for (const phone of parsed.input.telefones) {
      await client.query('INSERT INTO telefone_aluno (id_aluno, numero_telefone) VALUES ($1, $2)', [studentId, phone]);
    }
    await client.query('COMMIT');
    response.json({ message: 'Dados do aluno actualizados com sucesso.', aluno: await fetchStudent(studentId) });
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally { client.release(); }
}

export async function deleteAluno(request: Request, response: Response): Promise<void> {
  const studentId = parsePositiveInt(request.params.id);
  if (!studentId) { response.status(400).json({ message: 'Identificador de aluno inválido.' }); return; }
  const user = (request as RequestWithRole).authUser;
  const client = await databasePool.connect();
  try {
    await client.query('BEGIN');
    const current = await client.query<{ id_turno: number }>(
      `SELECT t.id_turno FROM aluno a JOIN turma t ON t.id_turma = a.id_turma WHERE a.id_aluno = $1 FOR UPDATE OF a`,
      [studentId],
    );
    if (!current.rows[0]) {
      await client.query('ROLLBACK'); response.status(404).json({ message: 'Aluno não encontrado.' }); return;
    }
    if (user.role === 'COORDENADOR' && current.rows[0].id_turno !== user.shiftId) {
      await client.query('ROLLBACK'); response.status(403).json({ message: 'Não pode remover um aluno de outro turno.' }); return;
    }
    await client.query('DELETE FROM aluno WHERE id_aluno = $1', [studentId]);
    await client.query('COMMIT');
    response.json({ message: 'Aluno removido com sucesso.' });
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
<<<<<<< HEAD
    if (errorCode(error) === '23503') {
      response.status(409).json({ message: 'Este aluno tem ocorrências registadas e não pode ser removido. Pode marcá-lo como Inactivo ou Transferido.' });
      return;
    }
    throw error;
  } finally { client.release(); }
}
=======
    throw error;
  } finally { client.release(); }
}

// RF10 — Histórico cronológico individual do aluno ================================================

type GravidadeOcorrencia = 'BAIXA' | 'MEDIA' | 'ALTA' | 'MUITO_ALTA';
type TipoInterveniente = 'PROFESSOR' | 'FUNCIONARIO' | 'OUTRO';
type EstadoMedida = 'PENDENTE' | 'EM_CURSO' | 'CUMPRIDA' | 'INCUMPRIDA';

interface HistoricoAlunoRow {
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

interface HistoricoOcorrenciaRow {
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
}

interface HistoricoTestemunhaRow {
  id_testemunha: number;
  id_ocorrencia: number;
  nome: string;
  tipo_interveniente: TipoInterveniente;
  funcao: string | null;
  contacto: string | null;
  depoimento: string | null;
}

interface HistoricoMedidaRow {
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

function extractAuthenticatedUserId(req: Request): number | null {
  const raw = req as unknown as {
    authUser?: { id?: number; id_utilizador?: number; userId?: number };
    user?: { id?: number; id_utilizador?: number; userId?: number };
    auth?: { sub?: number; id?: number };
  };
  const candidate =
    raw.authUser?.id ??
    raw.authUser?.id_utilizador ??
    raw.authUser?.userId ??
    raw.user?.id ??
    raw.user?.id_utilizador ??
    raw.user?.userId ??
    raw.auth?.sub ??
    raw.auth?.id;
  return typeof candidate === 'number' && Number.isSafeInteger(candidate) && candidate > 0
    ? candidate
    : null;
}

function normalizeRoleCode(designacao: string): 'ADMIN' | 'COORDENADOR' | 'DIRECCAO' {
  const clean = designacao
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toUpperCase();
  if (clean === 'ADMIN' || clean.startsWith('ADMINISTRADOR')) return 'ADMIN';
  if (clean === 'COORDENADOR' || clean.startsWith('COORDENADOR')) return 'COORDENADOR';
  return 'DIRECCAO';
}

/** GET /api/alunos/:id/historico — Histórico cronológico individual do aluno (RF10). */
export async function getHistoricoAluno(req: Request, res: Response): Promise<void> {
  const idAluno = parsePositiveInt(req.params.id);
  if (!idAluno) {
    res.status(400).json({ message: 'Identificador de aluno inválido.' });
    return;
  }

  const rawReq = req as unknown as {
    authUser?: {
      id?: number;
      id_utilizador?: number;
      role?: string;
      roleCode?: string;
      shiftId?: number | null;
      id_turno?: number | null;
    };
    user?: { id?: number; id_utilizador?: number; role?: string; roleCode?: string };
    auth?: { sub?: number; id?: number; roleCode?: string };
  };

  const userId = extractAuthenticatedUserId(req);

  try {
    let roleCode: 'ADMIN' | 'COORDENADOR' | 'DIRECCAO';
    let actorTurnoId: number | null = null;

    if (userId) {
      const actorResult = await databasePool.query<{
        id_utilizador: number;
        estado: string;
        id_turno: number | null;
        perfil_designacao: string;
      }>(
        `
          SELECT
            u.id_utilizador,
            u.estado,
            u.id_turno,
            p.designacao AS perfil_designacao
          FROM utilizador u
          INNER JOIN perfil p ON p.id_perfil = u.id_perfil
          WHERE u.id_utilizador = $1
          LIMIT 1
        `,
        [userId],
      );

      const actor = actorResult.rows[0];
      if (!actor || actor.estado !== 'ACTIVO') {
        res.status(401).json({ message: 'Conta inactiva ou sessão inválida.' });
        return;
      }

      roleCode = normalizeRoleCode(actor.perfil_designacao);
      actorTurnoId = actor.id_turno ?? rawReq.authUser?.shiftId ?? null;
    } else if (rawReq.authUser?.role || rawReq.authUser?.roleCode || rawReq.user?.role || rawReq.auth?.roleCode) {
      roleCode = normalizeRoleCode(
        rawReq.authUser?.role ?? rawReq.authUser?.roleCode ?? rawReq.user?.role ?? rawReq.auth?.roleCode ?? '',
      );
      actorTurnoId = rawReq.authUser?.shiftId ?? rawReq.authUser?.id_turno ?? null;
    } else {
      res.status(401).json({ message: 'Sessão inválida. Volte a iniciar sessão.' });
      return;
    }

    const alunoResult = await databasePool.query<HistoricoAlunoRow>(
      `
        SELECT
          a.id_aluno,
          a.id_turma,
          t.designacao AS turma_designacao,
          t.ano_lectivo,
          t.id_turno,
          tu.designacao AS turno_designacao,
          cu.nome AS curso_nome,
          cl.designacao AS classe_designacao,
          a.nome,
          a.sexo,
          TO_CHAR(a.data_nascimento, 'YYYY-MM-DD') AS data_nascimento,
          a.endereco,
          a.estado,
          COALESCE(
            ARRAY_AGG(ta.numero_telefone ORDER BY ta.id_telefone)
              FILTER (WHERE ta.numero_telefone IS NOT NULL),
            '{}'::VARCHAR[]
          ) AS telefones
        FROM aluno a
        INNER JOIN turma t ON t.id_turma = a.id_turma
        INNER JOIN turno tu ON tu.id_turno = t.id_turno
        INNER JOIN curso cu ON cu.id_curso = t.id_curso
        INNER JOIN classe cl ON cl.id_classe = t.id_classe
        LEFT JOIN telefone_aluno ta ON ta.id_aluno = a.id_aluno
        WHERE a.id_aluno = $1
        GROUP BY
          a.id_aluno, t.id_turma, t.designacao, t.ano_lectivo, t.id_turno,
          tu.designacao, cu.nome, cl.designacao
      `,
      [idAluno],
    );

    const aluno = alunoResult.rows[0];
    if (!aluno) {
      res.status(404).json({ message: 'Aluno não encontrado.' });
      return;
    }

    if (roleCode === 'COORDENADOR' && (!actorTurnoId || aluno.id_turno !== actorTurnoId)) {
      res.status(403).json({
        message: 'Sem permissão para consultar o histórico de alunos fora do seu turno.',
      });
      return;
    }

    const ocorrenciasResult = await databasePool.query<HistoricoOcorrenciaRow>(
      `
        SELECT
          o.id_ocorrencia,
          oa.id_ocorrencia_aluno,
          TO_CHAR(o.data_ocorrencia, 'YYYY-MM-DD') AS data_ocorrencia,
          TO_CHAR(o.hora_ocorrencia, 'HH24:MI') AS hora_ocorrencia,
          o.local,
          o.tipo,
          o.gravidade,
          o.descricao,
          o.data_registo::TEXT AS data_registo,
          u.nome AS registado_por,
          oa.participacao,
          oa.observacao
        FROM ocorrencia_aluno oa
        INNER JOIN ocorrencia o ON o.id_ocorrencia = oa.id_ocorrencia
        INNER JOIN utilizador u ON u.id_utilizador = o.id_utilizador
        WHERE oa.id_aluno = $1
        ORDER BY o.data_ocorrencia DESC, o.hora_ocorrencia DESC, o.id_ocorrencia DESC
      `,
      [idAluno],
    );

    const ocorrenciasRows = ocorrenciasResult.rows;
    const ocorrenciaIds = ocorrenciasRows.map((row) => row.id_ocorrencia);
    const ocorrenciaAlunoIds = ocorrenciasRows.map((row) => row.id_ocorrencia_aluno);

    const [testemunhasResult, medidasResult] = await Promise.all([
      ocorrenciaIds.length > 0
        ? databasePool.query<HistoricoTestemunhaRow>(
            `
              SELECT
                id_testemunha,
                id_ocorrencia,
                nome,
                tipo_interveniente,
                funcao,
                contacto,
                depoimento
              FROM ocorrencia_testemunha
              WHERE id_ocorrencia = ANY($1::INT[])
              ORDER BY id_testemunha ASC
            `,
            [ocorrenciaIds],
          )
        : Promise.resolve({ rows: [] as HistoricoTestemunhaRow[] }),
      ocorrenciaAlunoIds.length > 0
        ? databasePool.query<HistoricoMedidaRow>(
            `
              SELECT
                id_medida,
                id_ocorrencia_aluno,
                designacao,
                descricao,
                TO_CHAR(data_aplicacao, 'YYYY-MM-DD') AS data_aplicacao,
                TO_CHAR(prazo, 'YYYY-MM-DD') AS prazo,
                estado,
                observacoes,
                data_actualizacao::TEXT AS data_actualizacao
              FROM medida
              WHERE id_ocorrencia_aluno = ANY($1::INT[])
              ORDER BY data_aplicacao DESC, id_medida DESC
            `,
            [ocorrenciaAlunoIds],
          )
        : Promise.resolve({ rows: [] as HistoricoMedidaRow[] }),
    ]);

    const testemunhasPorOcorrencia = new Map<number, HistoricoTestemunhaRow[]>();
    for (const testemunha of testemunhasResult.rows) {
      const lista = testemunhasPorOcorrencia.get(testemunha.id_ocorrencia) ?? [];
      lista.push(testemunha);
      testemunhasPorOcorrencia.set(testemunha.id_ocorrencia, lista);
    }

    const medidasPorVinculo = new Map<number, HistoricoMedidaRow[]>();
    for (const medida of medidasResult.rows) {
      const lista = medidasPorVinculo.get(medida.id_ocorrencia_aluno) ?? [];
      lista.push(medida);
      medidasPorVinculo.set(medida.id_ocorrencia_aluno, lista);
    }

    const resumo = {
      total_ocorrencias: ocorrenciasRows.length,
      total_medidas: medidasResult.rows.length,
      medidas_pendentes: medidasResult.rows.filter((m) => m.estado === 'PENDENTE').length,
      medidas_em_curso: medidasResult.rows.filter((m) => m.estado === 'EM_CURSO').length,
      medidas_cumpridas: medidasResult.rows.filter((m) => m.estado === 'CUMPRIDA').length,
      medidas_incumpridas: medidasResult.rows.filter((m) => m.estado === 'INCUMPRIDA').length,
    };

    const historico = ocorrenciasRows.map((item) => ({
      ...item,
      testemunhas: testemunhasPorOcorrencia.get(item.id_ocorrencia) ?? [],
      medidas: medidasPorVinculo.get(item.id_ocorrencia_aluno) ?? [],
    }));

    res.status(200).json({ aluno, resumo, historico });
  } catch (error) {
    console.error('Erro ao consultar histórico individual do aluno:', error);
    res.status(500).json({ message: 'Não foi possível carregar o histórico individual do aluno.' });
  }
}
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
