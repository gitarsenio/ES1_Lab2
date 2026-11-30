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

COMMIT;
