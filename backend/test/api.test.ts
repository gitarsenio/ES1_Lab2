import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, describe, it } from 'node:test';
import type { Server } from 'node:http';
import { app } from '../src/app.js';
import { databasePool } from '../src/config/database.js';

const CREDENCIAIS = {
  admin: { email: 'admin@escola.test', password: 'Admin@2026!' },
  coordenador: { email: 'coordenador@escola.test', password: 'Coord@2026!' },
  direccao: { email: 'direccao@escola.test', password: 'Direccao@2026!' },
} as const;

type Perfil = keyof typeof CREDENCIAIS;
type Json = Record<string, any>;

let server: Server;
let base: string;
const sessoes = new Map<Perfil, string>();

async function pedido(method: string, path: string, perfil?: Perfil, body?: unknown): Promise<{ status: number; json: Json }> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (perfil) headers.Cookie = sessoes.get(perfil) ?? '';
  const response = await fetch(`${base}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = (await response.json().catch(() => ({}))) as Json;
  return { status: response.status, json };
}

async function autenticar(perfil: Perfil): Promise<void> {
  const response = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(CREDENCIAIS[perfil]),
  });
  assert.equal(response.status, 200, `login de ${perfil} deve funcionar`);
  const cookie = response.headers.getSetCookie().find((value) => value.startsWith('caderneta_session='));
  assert.ok(cookie, 'o login deve definir o cookie de sessão');
  sessoes.set(perfil, cookie.split(';')[0]);
}

function hoje(): string {
  return new Date().toISOString().slice(0, 10);
}

before(async () => {
  server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', () => resolve()));
  const { port } = server.address() as AddressInfo;
  base = `http://127.0.0.1:${port}`;
  await Promise.all((Object.keys(CREDENCIAIS) as Perfil[]).map(autenticar));
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
  await databasePool.end();
});

describe('Estado e autenticação (RF01)', () => {
  it('health confirma a ligação à base de dados sem revelar o nome da base', async () => {
    const { status, json } = await pedido('GET', '/api/health');
    assert.equal(status, 200);
    assert.equal(json.database.status, 'connected');
    assert.equal(json.database.name, undefined);
  });

  it('rejeita credenciais erradas sem indicar qual o campo incorrecto', async () => {
    const { status, json } = await pedido('POST', '/api/auth/login', undefined, { email: 'admin@escola.test', password: 'errada' });
    assert.equal(status, 401);
    assert.match(json.message, /incorrectos/);
  });

  it('expõe o perfil e o turno do coordenador na sessão', async () => {
    const { status, json } = await pedido('GET', '/api/auth/me', 'coordenador');
    assert.equal(status, 200);
    assert.equal(json.user.role, 'COORDENADOR');
    assert.equal(json.user.shiftName, 'Manhã');
  });

  it('bloqueia pedidos sem sessão válida', async () => {
    const { status: alunos } = await pedido('GET', '/api/alunos');
    const { status: ocorrencias } = await pedido('GET', '/api/ocorrencias');
    assert.equal(alunos, 401);
    assert.equal(ocorrencias, 401);
  });

  it('devolve JSON 404 para endpoints inexistentes', async () => {
    const { status, json } = await pedido('GET', '/api/nao-existe', 'admin');
    assert.equal(status, 404);
    assert.ok(json.message);
  });
});

describe('Controlo de acesso por perfil (RBAC, RNF10)', () => {
  it('a Direcção consulta mas não escreve', async () => {
    assert.equal((await pedido('GET', '/api/alunos', 'direccao')).status, 200);
    assert.equal((await pedido('GET', '/api/turmas', 'direccao')).status, 200);
    assert.equal((await pedido('POST', '/api/alunos', 'direccao', {})).status, 403);
    assert.equal((await pedido('POST', '/api/turmas', 'direccao', {})).status, 403);
    assert.equal((await pedido('POST', '/api/ocorrencias', 'direccao', {})).status, 403);
    assert.equal((await pedido('POST', '/api/medidas', 'direccao', {})).status, 403);
  });

  it('o coordenador só vê alunos do seu turno', async () => {
    const { status, json } = await pedido('GET', '/api/alunos', 'coordenador');
    assert.equal(status, 200);
    assert.ok(json.alunos.length > 0);
    assert.ok(json.alunos.every((aluno: Json) => aluno.turno === 'Manhã'));
  });

  it('o coordenador não consulta o histórico de um aluno de outro turno', async () => {
    const { json: todos } = await pedido('GET', '/api/alunos', 'admin');
    const doutroTurno = todos.alunos.find((aluno: Json) => aluno.turno === 'Tarde');
    assert.ok(doutroTurno, 'a base de dados de teste deve ter um aluno do turno da Tarde');
    const { status } = await pedido('GET', `/api/alunos/${doutroTurno.id_aluno}/historico`, 'coordenador');
    assert.equal(status, 403);
  });

  it('o coordenador consulta o histórico de um aluno do seu turno', async () => {
    const { json: alunos } = await pedido('GET', '/api/alunos', 'coordenador');
    const { status, json } = await pedido('GET', `/api/alunos/${alunos.alunos[0].id_aluno}/historico`, 'coordenador');
    assert.equal(status, 200);
    assert.ok(Array.isArray(json.historico));
    assert.equal(typeof json.resumo.total_medidas, 'number');
  });
});

describe('Turmas (RF03)', () => {
  it('o coordenador vê apenas turmas do seu turno', async () => {
    const { status, json } = await pedido('GET', '/api/turmas', 'coordenador');
    assert.equal(status, 200);
    assert.ok(json.turmas.every((turma: Json) => turma.turno === 'Manhã'));
  });

  it('o coordenador não cria turmas noutro turno', async () => {
    const { json: opcoes } = await pedido('GET', '/api/turmas/opcoes', 'admin');
    const tarde = opcoes.turnos.find((turno: Json) => turno.designacao === 'Tarde');
    const { status } = await pedido('POST', '/api/turmas', 'coordenador', {
      turnoId: tarde.id_turno, cursoId: opcoes.cursos[0].id_curso, classeId: opcoes.classes[0].id_classe,
      designacao: `T-${Date.now()}`, anoLectivo: '2026/2027',
    });
    assert.equal(status, 403);
  });

  it('valida o formato do ano lectivo', async () => {
    const { status, json } = await pedido('POST', '/api/turmas', 'admin', {
      turnoId: 1, cursoId: 1, classeId: 1, designacao: 'X', anoLectivo: '2026-2027',
    });
    assert.equal(status, 400);
    assert.match(json.message, /ano lectivo/);
  });

  it('cria, actualiza e remove uma turma sem alunos', async () => {
    const { json: opcoes } = await pedido('GET', '/api/turmas/opcoes', 'coordenador');
    const payload = {
      turnoId: opcoes.turnos[0].id_turno,
      cursoId: opcoes.cursos[0].id_curso,
      classeId: opcoes.classes[0].id_classe,
      designacao: `TST-${Date.now()}`,
      anoLectivo: '2026/2027',
    };

    const criada = await pedido('POST', '/api/turmas', 'coordenador', payload);
    assert.equal(criada.status, 201);
    const id = criada.json.turma.id_turma;

    const duplicada = await pedido('POST', '/api/turmas', 'coordenador', payload);
    assert.equal(duplicada.status, 409);

    const actualizada = await pedido('PUT', `/api/turmas/${id}`, 'coordenador', { ...payload, designacao: `${payload.designacao}-B` });
    assert.equal(actualizada.status, 200);
    assert.equal(actualizada.json.turma.designacao, `${payload.designacao}-B`);

    const removida = await pedido('DELETE', `/api/turmas/${id}`, 'coordenador');
    assert.equal(removida.status, 200);
  });

  it('não remove uma turma que tem alunos', async () => {
    const { json } = await pedido('GET', '/api/turmas', 'admin');
    const comAlunos = json.turmas.find((turma: Json) => turma.total_alunos > 0);
    assert.ok(comAlunos);
    const { status, json: corpo } = await pedido('DELETE', `/api/turmas/${comAlunos.id_turma}`, 'admin');
    assert.equal(status, 409);
    assert.match(corpo.message, /alunos associados/);
  });
});

describe('Alunos (RF04)', () => {
  it('cria, actualiza e remove um aluno do próprio turno', async () => {
    const { json: turmas } = await pedido('GET', '/api/turmas', 'coordenador');
    const turma = turmas.turmas[0];
    const payload = {
      nome: `Aluno de Teste ${Date.now()}`,
      sexo: 'F',
      dataNascimento: '2010-05-10',
      endereco: 'Rua de teste',
      estado: 'ACTIVO',
      turmaId: turma.id_turma,
      telefones: ['+244 900 000 999'],
    };

    const criado = await pedido('POST', '/api/alunos', 'coordenador', payload);
    assert.equal(criado.status, 201);
    const id = criado.json.aluno.id_aluno;
    assert.deepEqual(criado.json.aluno.telefones, ['+244 900 000 999']);

    const actualizado = await pedido('PUT', `/api/alunos/${id}`, 'coordenador', { ...payload, estado: 'INACTIVO', telefones: [] });
    assert.equal(actualizado.status, 200);
    assert.equal(actualizado.json.aluno.estado, 'INACTIVO');

    assert.equal((await pedido('DELETE', `/api/alunos/${id}`, 'coordenador')).status, 200);
  });

  it('não permite criar aluno com data de nascimento futura', async () => {
    const { json: turmas } = await pedido('GET', '/api/turmas', 'admin');
    const { status, json } = await pedido('POST', '/api/alunos', 'admin', {
      nome: 'Futuro', sexo: 'M', dataNascimento: '2999-01-01', endereco: '', estado: 'ACTIVO',
      turmaId: turmas.turmas[0].id_turma, telefones: [],
    });
    assert.equal(status, 400);
    assert.match(json.message, /futuro/);
  });

  it('devolve 409 ao remover um aluno que tem ocorrências', async () => {
    const { json } = await pedido('GET', '/api/alunos?search=Bruno', 'admin');
    const bruno = json.alunos[0];
    const { status, json: corpo } = await pedido('DELETE', `/api/alunos/${bruno.id_aluno}`, 'admin');
    assert.equal(status, 409);
    assert.match(corpo.message, /ocorrências/);
  });
});

describe('Ocorrências (RF05–RF07)', () => {
  it('lista as ocorrências com alunos e testemunhas', async () => {
    const { status, json } = await pedido('GET', '/api/ocorrencias', 'admin');
    assert.equal(status, 200);
    assert.ok(json.ocorrencias.length >= 2);
    const comTestemunhas = json.ocorrencias.find((o: Json) => o.testemunhas.length > 0);
    assert.ok(comTestemunhas);
  });

  it('o coordenador não regista ocorrência com alunos de outro turno', async () => {
    const { json } = await pedido('GET', '/api/alunos', 'admin');
    const tarde = json.alunos.find((aluno: Json) => aluno.turno === 'Tarde');
    const { status } = await pedido('POST', '/api/ocorrencias', 'coordenador', {
      dataOcorrencia: hoje(), horaOcorrencia: '10:00', local: 'Sala', tipo: 'Teste', gravidade: 'BAIXA',
      descricao: 'Teste de isolamento de turno', alunos: [{ idAluno: tarde.id_aluno }], testemunhas: [],
    });
    assert.equal(status, 403);
  });

  it('regista uma ocorrência com alunos de turmas diferentes e testemunhas', async () => {
    const { json } = await pedido('GET', '/api/alunos', 'admin');
    const manha = json.alunos.filter((aluno: Json) => aluno.turno === 'Manhã').slice(0, 2);
    assert.equal(manha.length, 2);
    const { status, json: corpo } = await pedido('POST', '/api/ocorrencias', 'coordenador', {
      dataOcorrencia: hoje(), horaOcorrencia: '11:30', local: `Local de teste ${Date.now()}`, tipo: 'Teste automatizado',
      gravidade: 'MEDIA', descricao: 'Ocorrência criada pelos testes automatizados.',
      alunos: manha.map((aluno: Json) => ({ idAluno: aluno.id_aluno, participacao: 'ENVOLVIDO', observacao: '' })),
      testemunhas: [{ nome: 'Testemunha de teste', tipoInterveniente: 'FUNCIONARIO', funcao: 'Auxiliar', contacto: '', depoimento: '' }],
    });
    assert.equal(status, 201);
    assert.equal(corpo.ocorrencia.alunos.length, 2);
    assert.equal(corpo.ocorrencia.testemunhas.length, 1);
  });

  it('rejeita uma ocorrência sem alunos', async () => {
    const { status, json } = await pedido('POST', '/api/ocorrencias', 'admin', {
      dataOcorrencia: hoje(), horaOcorrencia: '11:30', local: 'Sala', tipo: 'Teste', gravidade: 'BAIXA',
      descricao: 'Sem alunos', alunos: [], testemunhas: [],
    });
    assert.equal(status, 400);
    assert.match(json.message, /pelo menos um aluno/);
  });
});

describe('Medidas (RF08–RF09)', () => {
  it('aplica, actualiza e remove uma medida a um aluno envolvido', async () => {
    const { json: envolvidos } = await pedido('GET', '/api/medidas/ocorrencias-alunos', 'admin');
    const alvo = envolvidos.envolvidos[0];
    const payload = {
      ocorrenciaAlunoId: alvo.id_ocorrencia_aluno,
      designacao: `Medida de teste ${Date.now()}`,
      descricao: 'Medida aplicada pelos testes automatizados.',
      dataAplicacao: hoje(),
      prazo: '',
      estado: 'PENDENTE',
      observacoes: '',
    };

    const criada = await pedido('POST', '/api/medidas', 'coordenador', payload);
    assert.equal(criada.status, 201);
    const id = criada.json.medida.id_medida;

    const actualizada = await pedido('PUT', `/api/medidas/${id}`, 'coordenador', { ...payload, estado: 'CUMPRIDA', observacoes: 'Concluída.' });
    assert.equal(actualizada.status, 200);
    assert.equal(actualizada.json.medida.estado, 'CUMPRIDA');

    assert.equal((await pedido('DELETE', `/api/medidas/${id}`, 'coordenador')).status, 200);
  });

  it('valida que o prazo não é anterior à data de aplicação', async () => {
    const { json: envolvidos } = await pedido('GET', '/api/medidas/ocorrencias-alunos', 'admin');
    const { status, json } = await pedido('POST', '/api/medidas', 'admin', {
      ocorrenciaAlunoId: envolvidos.envolvidos[0].id_ocorrencia_aluno,
      designacao: 'Prazo inválido', descricao: 'Teste', dataAplicacao: '2026-12-09', prazo: '2026-12-01',
      estado: 'PENDENTE', observacoes: '',
    });
    assert.equal(status, 400);
    assert.match(json.message, /prazo/);
  });

  it('lista medidas com filtro por estado', async () => {
    const { status, json } = await pedido('GET', '/api/medidas?estado=PENDENTE', 'direccao');
    assert.equal(status, 200);
    assert.ok(json.medidas.every((medida: Json) => medida.estado === 'PENDENTE'));
  });
});

describe('Painel (RF14–RF15)', () => {
  it('devolve indicadores coerentes com o perfil', async () => {
    const admin = await pedido('GET', '/api/painel/resumo', 'admin');
    const coordenador = await pedido('GET', '/api/painel/resumo', 'coordenador');
    assert.equal(admin.status, 200);
    assert.equal(coordenador.status, 200);
    assert.ok(coordenador.json.totais.alunosActivos <= admin.json.totais.alunosActivos);
    assert.ok(coordenador.json.totais.turmas <= admin.json.totais.turmas);
    assert.deepEqual(Object.keys(admin.json.medidasPorEstado).sort(), ['CUMPRIDA', 'EM_CURSO', 'INCUMPRIDA', 'PENDENTE']);
  });

  it('inclui medidas com prazo vencido ou a vencer nos próximos dias', async () => {
    const { json } = await pedido('GET', '/api/painel/resumo', 'admin');
    assert.ok(json.medidasAVencer.length > 0);
    assert.ok(json.medidasAVencer.every((medida: Json) => medida.dias_restantes <= json.diasAvisoPrazo));
  });
});
