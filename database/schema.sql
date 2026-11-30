-- ============================================================================
-- Projecto: Caderneta Digital do Coordenador de Turno
-- SGBD: PostgreSQL 14+
-- Sprint 2: Autenticação/Perfis (RF01) + Base Estrutural pronta para Sprint 3
-- ============================================================================

BEGIN;

-- ----------------------------------------------------------------------------
-- 1. Tabela: perfil
-- Suporta RF01 (Administrador, Coordenador de Turno, Direcção Escolar)
-- ----------------------------------------------------------------------------
CREATE TABLE perfil (
    id_perfil   INTEGER GENERATED ALWAYS AS IDENTITY,
    designacao  VARCHAR(50)  NOT NULL,
    descricao   VARCHAR(255),

    CONSTRAINT pk_perfil PRIMARY KEY (id_perfil),
    CONSTRAINT uq_perfil_designacao UNIQUE (designacao)
);

-- ----------------------------------------------------------------------------
-- 2. Tabela: turno
-- ----------------------------------------------------------------------------
CREATE TABLE turno (
    id_turno    INTEGER GENERATED ALWAYS AS IDENTITY,
    designacao  VARCHAR(50)  NOT NULL,
    descricao   VARCHAR(255),

    CONSTRAINT pk_turno PRIMARY KEY (id_turno),
    CONSTRAINT uq_turno_designacao UNIQUE (designacao)
);

-- ----------------------------------------------------------------------------
-- 3. Tabela: curso
-- ----------------------------------------------------------------------------
CREATE TABLE curso (
    id_curso   INTEGER GENERATED ALWAYS AS IDENTITY,
    nome       VARCHAR(100) NOT NULL,
    descricao  VARCHAR(255),

    CONSTRAINT pk_curso PRIMARY KEY (id_curso),
    CONSTRAINT uq_curso_nome UNIQUE (nome)
);

-- ----------------------------------------------------------------------------
-- 4. Tabela: classe
-- ----------------------------------------------------------------------------
CREATE TABLE classe (
    id_classe   INTEGER GENERATED ALWAYS AS IDENTITY,
    designacao  VARCHAR(50) NOT NULL,

    CONSTRAINT pk_classe PRIMARY KEY (id_classe),
    CONSTRAINT uq_classe_designacao UNIQUE (designacao)
);

-- ----------------------------------------------------------------------------
-- 5. Tabela: utilizador
-- Suporta RF01 (login e perfil) e prepara RF02 (gestão de contas).
-- Nota: "senha" armazena apenas hash (ex.: bcrypt); "id_turno" é opcional
-- (preenchido para Coordenador de Turno; NULL para Administrador e Direcção).
-- ----------------------------------------------------------------------------
CREATE TABLE utilizador (
    id_utilizador  INTEGER GENERATED ALWAYS AS IDENTITY,
    id_perfil      INTEGER      NOT NULL,
    id_turno       INTEGER,
    nome           VARCHAR(120) NOT NULL,
    email          VARCHAR(150) NOT NULL,
    senha          VARCHAR(255) NOT NULL,
    estado         VARCHAR(20)  NOT NULL DEFAULT 'ACTIVO',
    data_criacao   TIMESTAMPTZ  NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_utilizador PRIMARY KEY (id_utilizador),
    CONSTRAINT uq_utilizador_email UNIQUE (email),
    CONSTRAINT fk_utilizador_perfil
        FOREIGN KEY (id_perfil)
        REFERENCES perfil (id_perfil)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT fk_utilizador_turno
        FOREIGN KEY (id_turno)
        REFERENCES turno (id_turno)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT ck_utilizador_email CHECK (POSITION('@' IN email) > 1),
    CONSTRAINT ck_utilizador_estado CHECK (estado IN ('ACTIVO', 'INACTIVO', 'BLOQUEADO'))
);

-- ----------------------------------------------------------------------------
-- 6. Tabela: turma
-- Liga a turma ao respectivo turno, curso e classe (estrutura base de RF03).
-- ----------------------------------------------------------------------------
CREATE TABLE turma (
    id_turma     INTEGER GENERATED ALWAYS AS IDENTITY,
    id_turno     INTEGER     NOT NULL,
    id_curso     INTEGER     NOT NULL,
    id_classe    INTEGER     NOT NULL,
    designacao   VARCHAR(50) NOT NULL,
    ano_lectivo  VARCHAR(20) NOT NULL,

    CONSTRAINT pk_turma PRIMARY KEY (id_turma),
    CONSTRAINT fk_turma_turno
        FOREIGN KEY (id_turno)
        REFERENCES turno (id_turno)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT fk_turma_curso
        FOREIGN KEY (id_curso)
        REFERENCES curso (id_curso)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT fk_turma_classe
        FOREIGN KEY (id_classe)
        REFERENCES classe (id_classe)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT uq_turma_unica UNIQUE (designacao, ano_lectivo, id_turno, id_curso, id_classe)
);

-- ----------------------------------------------------------------------------
-- 7. Tabela: aluno
-- Liga cada aluno à sua turma (estrutura base de RF04).
-- ----------------------------------------------------------------------------
CREATE TABLE aluno (
    id_aluno         INTEGER GENERATED ALWAYS AS IDENTITY,
    id_turma         INTEGER      NOT NULL,
    nome             VARCHAR(120) NOT NULL,
    sexo             CHAR(1)      NOT NULL,
    data_nascimento  DATE         NOT NULL,
    endereco         VARCHAR(255),
    estado           VARCHAR(20)  NOT NULL DEFAULT 'ACTIVO',

    CONSTRAINT pk_aluno PRIMARY KEY (id_aluno),
    CONSTRAINT fk_aluno_turma
        FOREIGN KEY (id_turma)
        REFERENCES turma (id_turma)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT ck_aluno_sexo CHECK (sexo IN ('M', 'F')),
    CONSTRAINT ck_aluno_data_nascimento CHECK (data_nascimento <= CURRENT_DATE),
    CONSTRAINT ck_aluno_estado CHECK (estado IN ('ACTIVO', 'INACTIVO', 'TRANSFERIDO'))
);

-- ----------------------------------------------------------------------------
-- 8. Tabela: telefone_aluno
-- Normalização 1:N do atributo multivalorado telefone do aluno.
-- ----------------------------------------------------------------------------
CREATE TABLE telefone_aluno (
    id_telefone      INTEGER GENERATED ALWAYS AS IDENTITY,
    id_aluno         INTEGER     NOT NULL,
    numero_telefone  VARCHAR(20) NOT NULL,

    CONSTRAINT pk_telefone_aluno PRIMARY KEY (id_telefone),
    CONSTRAINT fk_telefone_aluno_aluno
        FOREIGN KEY (id_aluno)
        REFERENCES aluno (id_aluno)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT uq_telefone_aluno_numero UNIQUE (id_aluno, numero_telefone)
);

-- ----------------------------------------------------------------------------
-- Índices (chaves estrangeiras e campos de pesquisa frequente)
-- ----------------------------------------------------------------------------
CREATE INDEX idx_utilizador_id_perfil ON utilizador (id_perfil);
CREATE INDEX idx_utilizador_id_turno ON utilizador (id_turno);
CREATE INDEX idx_turma_id_turno ON turma (id_turno);
CREATE INDEX idx_turma_id_curso ON turma (id_curso);
CREATE INDEX idx_turma_id_classe ON turma (id_classe);
CREATE INDEX idx_turma_ano_lectivo ON turma (ano_lectivo);
CREATE INDEX idx_aluno_id_turma ON aluno (id_turma);
CREATE INDEX idx_aluno_nome ON aluno (nome);
CREATE INDEX idx_telefone_aluno_id_aluno ON telefone_aluno (id_aluno);

COMMIT;
