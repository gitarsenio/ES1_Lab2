import type { Request, Response } from 'express';
import type { PoolClient } from 'pg';
import { databasePool } from '../config/database.js';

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

function parsePositiveInt(value: unknown): number | null {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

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
    throw error;
  } finally { client.release(); }
}
