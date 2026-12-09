-- ============================================================================
-- Projecto: Caderneta Digital do Coordenador de Turno
-- Ficheiro: database/seed.sql
-- SGBD: PostgreSQL 14+
-- Aviso (Lei n.º 22/11): Todos os nomes, e-mails, endereços e telefones abaixo
--                        são estritamente fictícios para fins de teste.
-- ============================================================================

BEGIN;

-- Extensão nativa do PostgreSQL para geração de hashes bcrypt ($2a$10$...)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Perfis de Acesso (RF01)
-- ----------------------------------------------------------------------------
INSERT INTO perfil (designacao, descricao)
VALUES
    ('ADMIN',       'Administrador — Gere contas, perfis e estrutura escolar.'),
    ('COORDENADOR', 'Coordenador de Turno — Gere turmas, alunos, ocorrências e medidas do seu turno.'),
    ('DIRECCAO',    'Direcção Escolar — Acesso em modo de consulta a relatórios e históricos.')
ON CONFLICT (designacao) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 2. Turnos (RF03)
-- ----------------------------------------------------------------------------
INSERT INTO turno (designacao, descricao)
VALUES
    ('Manhã', 'Período lectivo matinal (07:30 - 12:30)'),
    ('Tarde', 'Período lectivo vespertino (13:00 - 18:00)')
ON CONFLICT (designacao) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 3. Cursos (RF03)
-- ----------------------------------------------------------------------------
INSERT INTO curso (nome, descricao)
VALUES
    ('Informática de Gestão',          'Curso médio técnico de Informática de Gestão'),
    ('Ciências Físicas e Biológicas',  'Curso do ensino secundário geral — ramo científico')
ON CONFLICT (nome) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 4. Classes (RF03)
-- ----------------------------------------------------------------------------
INSERT INTO classe (designacao)
VALUES
    ('10.ª Classe'),
    ('11.ª Classe')
ON CONFLICT (designacao) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 5. Utilizadores de Teste (RF01 / RNF09 / RNF10)
-- Nota: Palavras-passe cifradas com bcrypt (custo 10). Credenciais de teste
--       documentadas apenas em database/README.md.
-- ----------------------------------------------------------------------------
INSERT INTO utilizador (id_perfil, id_turno, nome, email, senha, estado)
VALUES
    (
        (SELECT id_perfil FROM perfil WHERE designacao = 'ADMIN'),
        NULL,
        'Carlos Nogueira',
        'admin@escola.test',
        crypt('Admin@2026!', gen_salt('bf', 10)),
        'ACTIVO'
    ),
    (
        (SELECT id_perfil FROM perfil WHERE designacao = 'COORDENADOR'),
        (SELECT id_turno FROM turno WHERE designacao = 'Manhã'),
        'Helena Tavares',
        'coordenador@escola.test',
        crypt('Coord@2026!', gen_salt('bf', 10)),
        'ACTIVO'
    ),
    (
        (SELECT id_perfil FROM perfil WHERE designacao = 'DIRECCAO'),
        NULL,
        'Mateus Fonseca',
        'direccao@escola.test',
        crypt('Direccao@2026!', gen_salt('bf', 10)),
        'ACTIVO'
    )
ON CONFLICT (email) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 6. Turmas Fictícias (RF03)
-- ----------------------------------------------------------------------------
INSERT INTO turma (id_turno, id_curso, id_classe, designacao, ano_lectivo)
VALUES
    (
        (SELECT id_turno  FROM turno  WHERE designacao = 'Manhã'),
        (SELECT id_curso  FROM curso  WHERE nome = 'Informática de Gestão'),
        (SELECT id_classe FROM classe WHERE designacao = '10.ª Classe'),
        'IG10-A',
        '2026/2027'
    ),
    (
        (SELECT id_turno  FROM turno  WHERE designacao = 'Manhã'),
        (SELECT id_curso  FROM curso  WHERE nome = 'Ciências Físicas e Biológicas'),
        (SELECT id_classe FROM classe WHERE designacao = '10.ª Classe'),
        'CFB10-B',
        '2026/2027'
    ),
    (
        (SELECT id_turno  FROM turno  WHERE designacao = 'Tarde'),
        (SELECT id_curso  FROM curso  WHERE nome = 'Informática de Gestão'),
        (SELECT id_classe FROM classe WHERE designacao = '11.ª Classe'),
        'IG11-A',
        '2026/2027'
    )
ON CONFLICT (designacao, ano_lectivo, id_turno, id_curso, id_classe) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 7. Alunos Fictícios (RF04 — 6 alunos distribuídos pelas 3 turmas)
-- ----------------------------------------------------------------------------
INSERT INTO aluno (id_turma, nome, sexo, data_nascimento, endereco, estado)
SELECT
    t.id_turma,
    v.nome,
    v.sexo,
    v.data_nascimento::DATE,
    v.endereco,
    v.estado
FROM (
    VALUES
        ('IG10-A',  'Bruno Sebastião', 'M', '2010-03-14', 'Rua Fictícia 10, Bairro Teste A', 'ACTIVO'),
        ('IG10-A',  'Inês Lourenço',   'F', '2010-07-22', 'Rua Fictícia 18, Bairro Teste A', 'ACTIVO'),
        ('CFB10-B', 'Diogo Baptista',  'M', '2010-11-05', 'Rua Fictícia 25, Bairro Teste B', 'ACTIVO'),
        ('CFB10-B', 'Beatriz Monteiro','F', '2010-01-30', 'Rua Fictícia 31, Bairro Teste B', 'ACTIVO'),
        ('IG11-A',  'Tiago Figueiredo','M', '2009-05-19', 'Rua Fictícia 42, Bairro Teste C', 'ACTIVO'),
        ('IG11-A',  'Mariana Duarte',  'F', '2009-09-08', 'Rua Fictícia 50, Bairro Teste C', 'ACTIVO')
) AS v (turma_designacao, nome, sexo, data_nascimento, endereco, estado)
JOIN turma t
  ON t.designacao = v.turma_designacao
 AND t.ano_lectivo = '2026/2027'
WHERE NOT EXISTS (
    SELECT 1
    FROM aluno a
    WHERE a.nome = v.nome
      AND a.data_nascimento = v.data_nascimento::DATE
);

-- ----------------------------------------------------------------------------
-- 8. Telefones Fictícios de Alunos (relação 1:N — inclui aluno com 2 números)
-- ----------------------------------------------------------------------------
INSERT INTO telefone_aluno (id_aluno, numero_telefone)
SELECT
    a.id_aluno,
    v.numero_telefone
FROM (
    VALUES
        ('Bruno Sebastião',  '+244 900 000 001'),
        ('Bruno Sebastião',  '+244 900 000 002'),
        ('Inês Lourenço',    '+244 900 000 003'),
        ('Diogo Baptista',   '+244 900 000 004'),
        ('Beatriz Monteiro', '+244 900 000 005'),
        ('Tiago Figueiredo', '+244 900 000 006'),
        ('Mariana Duarte',   '+244 900 000 007')
) AS v (aluno_nome, numero_telefone)
JOIN aluno a ON a.nome = v.aluno_nome
ON CONFLICT (id_aluno, numero_telefone) DO NOTHING;


-- ----------------------------------------------------------------------------
-- 9. Ocorrências Fictícias (RF05)
-- ----------------------------------------------------------------------------
INSERT INTO ocorrencia
    (id_utilizador, data_ocorrencia, hora_ocorrencia, local, tipo, gravidade, descricao)
SELECT
    u.id_utilizador,
    v.data_ocorrencia::DATE,
    v.hora_ocorrencia::TIME,
    v.local,
    v.tipo,
    v.gravidade,
    v.descricao
FROM (
    VALUES
        ('coordenador@escola.test', '2026-11-25', '09:15', 'Pátio principal', 'CONFLITO ENTRE ALUNOS', 'MEDIA',
         'Discussão verbal entre alunos durante o intervalo, interrompida pela intervenção de um funcionário.'),
        ('coordenador@escola.test', '2026-11-27', '14:20', 'Corredor do bloco B', 'DANO MATERIAL', 'BAIXA',
         'Foi identificado material escolar danificado no corredor após o intervalo.')
) AS v (email, data_ocorrencia, hora_ocorrencia, local, tipo, gravidade, descricao)
JOIN utilizador u ON u.email = v.email
WHERE NOT EXISTS (
    SELECT 1 FROM ocorrencia o
    WHERE o.data_ocorrencia = v.data_ocorrencia::DATE
      AND o.hora_ocorrencia = v.hora_ocorrencia::TIME
      AND o.local = v.local
      AND o.tipo = v.tipo
      AND o.descricao = v.descricao
);

-- ----------------------------------------------------------------------------
-- 10. Alunos envolvidos nas ocorrências (RF06)
-- A primeira ocorrência demonstra a associação de alunos de turmas distintas.
-- ----------------------------------------------------------------------------
INSERT INTO ocorrencia_aluno (id_ocorrencia, id_aluno, participacao, observacao)
SELECT o.id_ocorrencia, a.id_aluno, v.participacao, v.observacao
FROM (
    VALUES
        ('2026-11-25'::DATE, '09:15'::TIME, 'Pátio principal', 'Bruno Sebastião', 'ENVOLVIDO', 'Participou na discussão verbal.'),
        ('2026-11-25'::DATE, '09:15'::TIME, 'Pátio principal', 'Diogo Baptista', 'ENVOLVIDO', 'Participou na discussão verbal.'),
        ('2026-11-27'::DATE, '14:20'::TIME, 'Corredor do bloco B', 'Inês Lourenço', 'ENVOLVIDO', 'Encontrava-se no local quando o dano foi identificado.')
) AS v (data_ocorrencia, hora_ocorrencia, local, aluno_nome, participacao, observacao)
JOIN ocorrencia o
  ON o.data_ocorrencia = v.data_ocorrencia
 AND o.hora_ocorrencia = v.hora_ocorrencia
 AND o.local = v.local
JOIN aluno a ON a.nome = v.aluno_nome
WHERE NOT EXISTS (
    SELECT 1 FROM ocorrencia_aluno oa
    WHERE oa.id_ocorrencia = o.id_ocorrencia
      AND oa.id_aluno = a.id_aluno
);

-- ----------------------------------------------------------------------------
-- 11. Testemunhas Fictícias (RF07)
-- ----------------------------------------------------------------------------
INSERT INTO ocorrencia_testemunha
    (id_ocorrencia, nome, tipo_interveniente, funcao, contacto, depoimento)
SELECT o.id_ocorrencia, v.nome, v.tipo_interveniente, v.funcao, v.contacto, v.depoimento
FROM (
    VALUES
        ('2026-11-25'::DATE, '09:15'::TIME, 'Pátio principal', 'Paulo Manuel', 'FUNCIONARIO',
         'Auxiliar de pátio', '+244 900 100 001', 'Presenciou a discussão e separou os alunos.'),
        ('2026-11-25'::DATE, '09:15'::TIME, 'Pátio principal', 'Rosa Domingos', 'PROFESSOR',
         'Professora', '+244 900 100 002', 'Chegou ao local durante a intervenção.'),
        ('2026-11-27'::DATE, '14:20'::TIME, 'Corredor do bloco B', 'Mário António', 'FUNCIONARIO',
         'Auxiliar', '+244 900 100 003', 'Comunicou a existência do material danificado.')
) AS v (data_ocorrencia, hora_ocorrencia, local, nome, tipo_interveniente, funcao, contacto, depoimento)
JOIN ocorrencia o
  ON o.data_ocorrencia = v.data_ocorrencia
 AND o.hora_ocorrencia = v.hora_ocorrencia
 AND o.local = v.local
WHERE NOT EXISTS (
    SELECT 1 FROM ocorrencia_testemunha t
    WHERE t.id_ocorrencia = o.id_ocorrencia
      AND t.nome = v.nome
);

-- ----------------------------------------------------------------------------
-- 12. Medidas Fictícias (RF08 / RF09)
-- ----------------------------------------------------------------------------
INSERT INTO medida
    (id_ocorrencia_aluno, designacao, descricao, data_aplicacao, prazo, estado, observacoes)
SELECT oa.id_ocorrencia_aluno, v.designacao, v.descricao,
       v.data_aplicacao::DATE, v.prazo::DATE, v.estado, v.observacoes
FROM (
    VALUES
        ('2026-11-25'::DATE, '09:15'::TIME, 'Pátio principal', 'Bruno Sebastião',
         'Reflexão orientada', 'Elaborar uma reflexão sobre a resolução pacífica de conflitos.',
         '2026-11-26'::DATE, '2026-12-03'::DATE, 'EM_CURSO', 'Acompanhamento pelo coordenador.'),
        ('2026-11-25'::DATE, '09:15'::TIME, 'Pátio principal', 'Diogo Baptista',
         'Advertência verbal', 'Reforçar as regras de convivência e respeito mútuo.',
         '2026-11-26'::DATE, '2026-12-03'::DATE, 'PENDENTE', 'Aguardar confirmação da conversa com o aluno.'),
        ('2026-11-27'::DATE, '14:20'::TIME, 'Corredor do bloco B', 'Inês Lourenço',
         'Reposição de material', 'Colaborar na reposição do material escolar danificado, após apuramento.',
         '2026-11-28'::DATE, '2026-12-05'::DATE, 'PENDENTE', 'Medida sujeita à validação da direcção de turma.')
) AS v (data_ocorrencia, hora_ocorrencia, local, aluno_nome, designacao, descricao,
        data_aplicacao, prazo, estado, observacoes)
JOIN ocorrencia o
  ON o.data_ocorrencia = v.data_ocorrencia
 AND o.hora_ocorrencia = v.hora_ocorrencia
 AND o.local = v.local
JOIN aluno a ON a.nome = v.aluno_nome
JOIN ocorrencia_aluno oa
  ON oa.id_ocorrencia = o.id_ocorrencia
 AND oa.id_aluno = a.id_aluno
WHERE NOT EXISTS (
    SELECT 1 FROM medida m
    WHERE m.id_ocorrencia_aluno = oa.id_ocorrencia_aluno
      AND m.designacao = v.designacao
);

COMMIT;
