import type { Request, Response } from 'express';
import { databasePool } from '../config/database.js';

const GRAVIDADES = ['BAIXA', 'MEDIA', 'ALTA', 'MUITO_ALTA'] as const;
const TIPOS_TESTEMUNHA = ['PROFESSOR', 'FUNCIONARIO', 'OUTRO'] as const;
type Gravidade = typeof GRAVIDADES[number];
type TestemunhaTipo = typeof TIPOS_TESTEMUNHA[number];
type TestemunhaInput = { nome: string; tipoInterveniente: TestemunhaTipo; funcao: string | null; contacto: string | null; depoimento: string | null };
type OcorrenciaInput = { dataOcorrencia: string; horaOcorrencia: string; local: string; tipo: string; gravidade: Gravidade; descricao: string; alunos: Array<{ idAluno: number; participacao: string | null; observacao: string | null }>; testemunhas: TestemunhaInput[] };

function positiveInt(value: unknown): number | null {
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}
function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function parseInput(body: unknown): { input?: OcorrenciaInput; error?: string } {
  if (!body || typeof body !== 'object') return { error: 'Envie os dados da ocorrência.' };
  const b = body as Record<string, unknown>;
  const dataOcorrencia = typeof b.dataOcorrencia === 'string' ? b.dataOcorrencia : '';
  const horaOcorrencia = typeof b.horaOcorrencia === 'string' ? b.horaOcorrencia : '';
  const local = typeof b.local === 'string' ? b.local.trim() : '';
  const tipo = typeof b.tipo === 'string' ? b.tipo.trim() : '';
  const descricao = typeof b.descricao === 'string' ? b.descricao.trim() : '';
  const gravidade = b.gravidade;
  if (!validDate(dataOcorrencia) || dataOcorrencia > new Date().toISOString().slice(0, 10)) return { error: 'Introduza uma data de ocorrência válida, não futura.' };
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(horaOcorrencia)) return { error: 'Introduza uma hora válida.' };
  if (!local || local.length > 150) return { error: 'O local é obrigatório e deve ter até 150 caracteres.' };
  if (!tipo || tipo.length > 80) return { error: 'O tipo é obrigatório e deve ter até 80 caracteres.' };
  if (!GRAVIDADES.includes(gravidade as Gravidade)) return { error: 'Seleccione uma gravidade válida.' };
  if (!descricao) return { error: 'A descrição da ocorrência é obrigatória.' };
  if (!Array.isArray(b.alunos) || b.alunos.length < 1) return { error: 'Associe pelo menos um aluno à ocorrência.' };
  const alunos: OcorrenciaInput['alunos'] = [];
  const ids = new Set<number>();
  for (const raw of b.alunos) {
    if (!raw || typeof raw !== 'object') return { error: 'A lista de alunos contém dados inválidos.' };
    const item = raw as Record<string, unknown>;
    const idAluno = positiveInt(item.idAluno);
    if (!idAluno || ids.has(idAluno)) return { error: 'Seleccione alunos válidos, sem repetições.' };
    ids.add(idAluno);
    alunos.push({ idAluno, participacao: typeof item.participacao === 'string' && item.participacao.trim() ? item.participacao.trim().slice(0, 80) : null, observacao: typeof item.observacao === 'string' && item.observacao.trim() ? item.observacao.trim() : null });
  }
  if (b.testemunhas !== undefined && !Array.isArray(b.testemunhas)) return { error: 'A lista de testemunhas é inválida.' };
  const testemunhas: TestemunhaInput[] = [];
  for (const raw of (b.testemunhas ?? []) as unknown[]) {
    if (!raw || typeof raw !== 'object') return { error: 'Uma testemunha contém dados inválidos.' };
    const item = raw as Record<string, unknown>;
    const nome = typeof item.nome === 'string' ? item.nome.trim() : '';
    const tipoInterveniente = item.tipoInterveniente;
    if (!nome || nome.length > 120 || !TIPOS_TESTEMUNHA.includes(tipoInterveniente as TestemunhaTipo)) return { error: 'Cada testemunha deve ter nome e tipo de interveniente válidos.' };
    testemunhas.push({ nome, tipoInterveniente: tipoInterveniente as TestemunhaTipo, funcao: typeof item.funcao === 'string' && item.funcao.trim() ? item.funcao.trim().slice(0, 100) : null, contacto: typeof item.contacto === 'string' && item.contacto.trim() ? item.contacto.trim().slice(0, 30) : null, depoimento: typeof item.depoimento === 'string' && item.depoimento.trim() ? item.depoimento.trim() : null });
  }
  return { input: { dataOcorrencia, horaOcorrencia, local, tipo, gravidade: gravidade as Gravidade, descricao, alunos, testemunhas } };
}

const SELECT_OCCURRENCES = `SELECT o.id_ocorrencia, to_char(o.data_ocorrencia, 'YYYY-MM-DD') AS data_ocorrencia,
  to_char(o.hora_ocorrencia, 'HH24:MI') AS hora_ocorrencia, o.local, o.tipo, o.gravidade, o.descricao,
  o.data_registo::text AS data_registo, u.nome AS registado_por,
  COALESCE((SELECT json_agg(json_build_object('id_aluno', a.id_aluno, 'nome', a.nome, 'id_turma', t.id_turma, 'turma', t.designacao, 'turno', tu.designacao, 'participacao', oa.participacao, 'observacao', oa.observacao) ORDER BY a.nome)
    FROM ocorrencia_aluno oa JOIN aluno a ON a.id_aluno = oa.id_aluno JOIN turma t ON t.id_turma = a.id_turma JOIN turno tu ON tu.id_turno = t.id_turno WHERE oa.id_ocorrencia = o.id_ocorrencia), '[]'::json) AS alunos,
  COALESCE((SELECT json_agg(json_build_object('id_testemunha', ot.id_testemunha, 'nome', ot.nome, 'tipo_interveniente', ot.tipo_interveniente, 'funcao', ot.funcao, 'contacto', ot.contacto, 'depoimento', ot.depoimento) ORDER BY ot.id_testemunha)
    FROM ocorrencia_testemunha ot WHERE ot.id_ocorrencia = o.id_ocorrencia), '[]'::json) AS testemunhas
 FROM ocorrencia o JOIN utilizador u ON u.id_utilizador = o.id_utilizador`;

export async function listOcorrencias(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) { response.status(401).json({ message: 'Inicie sessão para consultar as ocorrências.' }); return; }
  const values: unknown[] = [];
  const clauses: string[] = [];
  if (user.role === 'COORDENADOR') {
    if (user.shiftId === null) { response.status(403).json({ message: 'O coordenador não tem um turno associado.' }); return; }
    values.push(user.shiftId);
    clauses.push(`NOT EXISTS (SELECT 1 FROM ocorrencia_aluno ox JOIN aluno ax ON ax.id_aluno = ox.id_aluno JOIN turma tx ON tx.id_turma = ax.id_turma WHERE ox.id_ocorrencia = o.id_ocorrencia AND tx.id_turno <> $${values.length})`);
  }
  const search = typeof request.query.search === 'string' ? request.query.search.trim().slice(0, 100) : '';
  if (search) { values.push(`%${search}%`); clauses.push(`(o.tipo ILIKE $${values.length} OR o.local ILIKE $${values.length} OR o.descricao ILIKE $${values.length} OR EXISTS (SELECT 1 FROM ocorrencia_aluno os JOIN aluno ast ON ast.id_aluno = os.id_aluno WHERE os.id_ocorrencia = o.id_ocorrencia AND ast.nome ILIKE $${values.length}))`); }
  const result = await databasePool.query(`${SELECT_OCCURRENCES} ${clauses.length ? `WHERE ${clauses.join(' AND ')}` : ''} ORDER BY o.data_ocorrencia DESC, o.hora_ocorrencia DESC, o.id_ocorrencia DESC`, values);
  response.json({ ocorrencias: result.rows });
}

export async function createOcorrencia(request: Request, response: Response): Promise<void> {
  const user = request.authUser;
  if (!user) { response.status(401).json({ message: 'Inicie sessão para registar uma ocorrência.' }); return; }
  const parsed = parseInput(request.body);
  if (!parsed.input) { response.status(400).json({ message: parsed.error }); return; }
  const input = parsed.input;
  const client = await databasePool.connect();
  try {
    await client.query('BEGIN');
    const students = await client.query<{ id_aluno: number; id_turno: number }>(`SELECT a.id_aluno, t.id_turno FROM aluno a JOIN turma t ON t.id_turma = a.id_turma WHERE a.id_aluno = ANY($1::int[]) AND a.estado = 'ACTIVO'`, [input.alunos.map((a) => a.idAluno)]);
    if (students.rows.length !== input.alunos.length) { await client.query('ROLLBACK'); response.status(400).json({ message: 'Um ou mais alunos não existem ou não estão activos.' }); return; }
    if (user.role === 'COORDENADOR' && (user.shiftId === null || students.rows.some((student) => student.id_turno !== user.shiftId))) { await client.query('ROLLBACK'); response.status(403).json({ message: 'O coordenador só pode associar alunos do seu turno.' }); return; }
    const inserted = await client.query<{ id_ocorrencia: number }>(`INSERT INTO ocorrencia (id_utilizador, data_ocorrencia, hora_ocorrencia, local, tipo, gravidade, descricao) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id_ocorrencia`, [user.id, input.dataOcorrencia, input.horaOcorrencia, input.local, input.tipo, input.gravidade, input.descricao]);
    const id = inserted.rows[0].id_ocorrencia;
    for (const aluno of input.alunos) await client.query(`INSERT INTO ocorrencia_aluno (id_ocorrencia, id_aluno, participacao, observacao) VALUES ($1,$2,$3,$4)`, [id, aluno.idAluno, aluno.participacao, aluno.observacao]);
    for (const witness of input.testemunhas) await client.query(`INSERT INTO ocorrencia_testemunha (id_ocorrencia, nome, tipo_interveniente, funcao, contacto, depoimento) VALUES ($1,$2,$3,$4,$5,$6)`, [id, witness.nome, witness.tipoInterveniente, witness.funcao, witness.contacto, witness.depoimento]);
    await client.query('COMMIT');
    const result = await databasePool.query(`${SELECT_OCCURRENCES} WHERE o.id_ocorrencia = $1`, [id]);
    response.status(201).json({ message: 'Ocorrência registada com sucesso.', ocorrencia: result.rows[0] });
  } catch (error) { await client.query('ROLLBACK').catch(() => undefined); throw error; }
  finally { client.release(); }
}
