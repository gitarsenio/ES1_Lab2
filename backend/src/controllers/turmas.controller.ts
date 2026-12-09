import type { Request, Response } from 'express';
import { databasePool } from '../config/database.js';
import { errorCode, isAcademicYear, parsePositiveInt } from '../utils/validation.js';

interface TurmaInput {
  turnoId: number;
  cursoId: number;
  classeId: number;
  designacao: string;
  anoLectivo: string;
}

const TURMA_SELECT = `
  SELECT t.id_turma, t.designacao, t.ano_lectivo, t.id_turno, tu.designacao AS turno,
         t.id_curso, cu.nome AS curso, t.id_classe, cl.designacao AS classe,
         (SELECT COUNT(*)::INT FROM aluno a WHERE a.id_turma = t.id_turma) AS total_alunos
    FROM turma t
    JOIN turno tu ON tu.id_turno = t.id_turno
    JOIN curso cu ON cu.id_curso = t.id_curso
    JOIN classe cl ON cl.id_classe = t.id_classe`;

const SHIFT_CONFLICT_MESSAGE = 'Já existe uma turma com a mesma designação, ano lectivo, turno, curso e classe.';
const HAS_STUDENTS_MESSAGE = 'A turma tem alunos associados. Transfira ou remova esses alunos antes de eliminar a turma.';

function parseTurmaInput(body: unknown): { input?: TurmaInput; error?: string } {
  if (!body || typeof body !== 'object') return { error: 'Envie os dados da turma.' };
  const value = body as Record<string, unknown>;
  const designacao = typeof value.designacao === 'string' ? value.designacao.trim() : '';
  const anoLectivo = typeof value.anoLectivo === 'string' ? value.anoLectivo.trim() : '';
  const turnoId = parsePositiveInt(value.turnoId);
  const cursoId = parsePositiveInt(value.cursoId);
  const classeId = parsePositiveInt(value.classeId);

  if (!designacao || designacao.length > 50) return { error: 'A designação da turma é obrigatória e deve ter até 50 caracteres.' };
  if (!isAcademicYear(anoLectivo)) return { error: 'O ano lectivo deve ter o formato 2026/2027.' };
  if (!turnoId) return { error: 'Seleccione o turno da turma.' };
  if (!cursoId) return { error: 'Seleccione o curso da turma.' };
  if (!classeId) return { error: 'Seleccione a classe da turma.' };
  return { input: { turnoId, cursoId, classeId, designacao, anoLectivo } };
}

/** Um coordenador só gere turmas do seu turno; o Administrador gere todas. */
function canManageShift(request: Request, turnoId: number): boolean {
  const user = request.authUser;
  if (!user) return false;
  return user.role === 'ADMIN' || (user.role === 'COORDENADOR' && user.shiftId === turnoId);
}

async function fetchTurma(turmaId: number) {
  const result = await databasePool.query(`${TURMA_SELECT} WHERE t.id_turma = $1`, [turmaId]);
  return result.rows[0];
}

/** GET /api/turmas — Turmas visíveis ao perfil (RF03). */
export async function listTurmas(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) {
    response.status(401).json({ message: 'Inicie sessão para consultar as turmas.' });
    return;
  }
  const values: unknown[] = [];
  let where = '';
  if (user.role === 'COORDENADOR') {
    if (user.shiftId === null) {
      response.status(403).json({ message: 'O coordenador não tem um turno associado.' });
      return;
    }
    values.push(user.shiftId);
    where = 'WHERE t.id_turno = $1';
  }
  const result = await databasePool.query(
    `${TURMA_SELECT} ${where} ORDER BY tu.designacao, t.ano_lectivo DESC, t.designacao ASC`,
    values,
  );
  response.json({ turmas: result.rows });
}

/** GET /api/turmas/opcoes — Turnos, cursos e classes para o formulário de turma. */
export async function listOpcoesTurma(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) {
    response.status(401).json({ message: 'Inicie sessão para consultar as opções.' });
    return;
  }
  const isCoordinator = user.role === 'COORDENADOR';
  const [turnos, cursos, classes] = await Promise.all([
    databasePool.query(
      `SELECT id_turno, designacao FROM turno ${isCoordinator ? 'WHERE id_turno = $1' : ''} ORDER BY id_turno`,
      isCoordinator ? [user.shiftId] : [],
    ),
    databasePool.query('SELECT id_curso, nome FROM curso ORDER BY nome ASC'),
    databasePool.query('SELECT id_classe, designacao FROM classe ORDER BY id_classe ASC'),
  ]);
  response.json({ turnos: turnos.rows, cursos: cursos.rows, classes: classes.rows });
}

/** POST /api/turmas — Cria uma turma (RF03). */
export async function createTurma(request: Request, response: Response): Promise<void> {
  const parsed = parseTurmaInput(request.body);
  if (!parsed.input) {
    response.status(400).json({ message: parsed.error });
    return;
  }
  const input = parsed.input;
  if (!canManageShift(request, input.turnoId)) {
    response.status(403).json({ message: 'Não pode criar turmas noutro turno.' });
    return;
  }

  try {
    const inserted = await databasePool.query<{ id_turma: number }>(
      `INSERT INTO turma (id_turno, id_curso, id_classe, designacao, ano_lectivo)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id_turma`,
      [input.turnoId, input.cursoId, input.classeId, input.designacao, input.anoLectivo],
    );
    response.status(201).json({ message: 'Turma criada com sucesso.', turma: await fetchTurma(inserted.rows[0].id_turma) });
  } catch (error) {
    if (errorCode(error) === '23505') {
      response.status(409).json({ message: SHIFT_CONFLICT_MESSAGE });
      return;
    }
    throw error;
  }
}

/** PUT /api/turmas/:id — Actualiza os dados de uma turma (RF03). */
export async function updateTurma(request: Request, response: Response): Promise<void> {
  const turmaId = parsePositiveInt(request.params.id);
  if (!turmaId) {
    response.status(400).json({ message: 'Identificador de turma inválido.' });
    return;
  }
  const parsed = parseTurmaInput(request.body);
  if (!parsed.input) {
    response.status(400).json({ message: parsed.error });
    return;
  }
  const input = parsed.input;

  const current = await databasePool.query<{ id_turno: number }>('SELECT id_turno FROM turma WHERE id_turma = $1', [turmaId]);
  if (!current.rows[0]) {
    response.status(404).json({ message: 'Turma não encontrada.' });
    return;
  }
  if (!canManageShift(request, current.rows[0].id_turno)) {
    response.status(403).json({ message: 'Não pode editar uma turma de outro turno.' });
    return;
  }
  if (!canManageShift(request, input.turnoId)) {
    response.status(403).json({ message: 'Não pode transferir a turma para outro turno.' });
    return;
  }

  try {
    await databasePool.query(
      `UPDATE turma
          SET id_turno = $1, id_curso = $2, id_classe = $3, designacao = $4, ano_lectivo = $5
        WHERE id_turma = $6`,
      [input.turnoId, input.cursoId, input.classeId, input.designacao, input.anoLectivo, turmaId],
    );
    response.json({ message: 'Turma actualizada com sucesso.', turma: await fetchTurma(turmaId) });
  } catch (error) {
    if (errorCode(error) === '23505') {
      response.status(409).json({ message: SHIFT_CONFLICT_MESSAGE });
      return;
    }
    throw error;
  }
}

/** DELETE /api/turmas/:id — Remove uma turma sem alunos associados (RF03). */
export async function deleteTurma(request: Request, response: Response): Promise<void> {
  const turmaId = parsePositiveInt(request.params.id);
  if (!turmaId) {
    response.status(400).json({ message: 'Identificador de turma inválido.' });
    return;
  }

  const current = await databasePool.query<{ id_turno: number; total_alunos: number }>(
    `SELECT t.id_turno, (SELECT COUNT(*)::INT FROM aluno a WHERE a.id_turma = t.id_turma) AS total_alunos
       FROM turma t WHERE t.id_turma = $1`,
    [turmaId],
  );
  const turma = current.rows[0];
  if (!turma) {
    response.status(404).json({ message: 'Turma não encontrada.' });
    return;
  }
  if (!canManageShift(request, turma.id_turno)) {
    response.status(403).json({ message: 'Não pode remover uma turma de outro turno.' });
    return;
  }
  if (turma.total_alunos > 0) {
    response.status(409).json({ message: HAS_STUDENTS_MESSAGE });
    return;
  }

  try {
    await databasePool.query('DELETE FROM turma WHERE id_turma = $1', [turmaId]);
    response.json({ message: 'Turma removida com sucesso.' });
  } catch (error) {
    if (errorCode(error) === '23503') {
      response.status(409).json({ message: HAS_STUDENTS_MESSAGE });
      return;
    }
    throw error;
  }
}
