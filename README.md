# Caderneta Digital do Coordenador de Turno

**Disciplina:** Engenharia de Software I — Laboratório #02 (ISPTEC)  
**Ano lectivo:** 2026/2027  
**Turma:** M3  
**Grupo:** 3  
**Docente:** Judson Paiva

<<<<<<< HEAD
Aplicação web académica para apoiar o coordenador de turno na gestão de turmas, alunos, ocorrências disciplinares e pedagógicas, testemunhas, medidas aplicadas e histórico individual do estudante.

> **Estado actual:** SPA React (Vite, TypeScript, Tailwind CSS) ligada a uma API REST (Node.js, Express, TypeScript) e a uma base de dados PostgreSQL. Estão implementados os requisitos RF01 e RF03 a RF10, bem como o painel de indicadores (RF14–RF15, versão mínima). Ver a secção 5 para o detalhe e os testes executados.
=======
Aplicação web académica desenvolvida para apoiar o coordenador de turno na gestão e no acompanhamento de turmas, alunos, ocorrências disciplinares/pedagógicas, testemunhas, medidas aplicadas e histórico individual do estudante.

> **Estado actual (Sprint 3 — Produto Mínimo):** Arquitectura consolidada como **SPA React (Vite + TypeScript + Tailwind CSS)** ligada a uma **API REST (Node.js + Express + TypeScript)** e base de dados **PostgreSQL**. Inclui autenticação com controlo de acesso por perfil (`RF01`), gestão de alunos (`RF04`), aplicação e acompanhamento de medidas (`RF08`–`RF09`) e histórico individual do aluno (`RF10`) em integração contínua via Pull Requests revistos.
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

---

## 1. Equipa e Responsabilidades

| Membro                    | Conta GitHub                     | Responsabilidade (Scrum)  | Foco Técnico no Produto                                                                 |
| :------------------------ | :------------------------------- | :------------------------ | :-------------------------------------------------------------------------------------- |
| **Elidio Arsénio**        | `@gitarsenio`                    | Scrum Master / Developer  | Coordenação do fluxo Git/Kanban, `RF04` (Alunos) e `RF10` (Histórico do Aluno)          |
| **Feidao Décimo**         | `@Feidao10`                      | Product Owner / Developer | Priorização do backlog, modelo lógico e `RF08`–`RF09` (Medidas e Acompanhamento)        |
| **Azael Emídio**          | `@AzaelEmidio`                   | Developer                 | Modelo conceptual, base de dados PostgreSQL (`schema.sql`/`seed.sql`) e `RF03` (Turmas) |
| **Margareth De Carvalho** | `@margarethdecarvalho177-crypto` | Developer                 | Interface React/UX/WCAG 2.2 (`Navbar`) e `RF05`–`RF07` (Ocorrências e Testemunhas)      |

---

## 2. Links do Projecto

- **Repositório GitHub:** <https://github.com/gitarsenio/ES1_Lab2>
- **Quadro Kanban (`caderneta`):** <https://github.com/users/gitarsenio/projects/9>
- **Acordo de Processo:** [`docs/processo.md`](./docs/processo.md)
- **Requisitos, Casos de Uso e Modelos de Dados:** [`docs/requisitos.md`](./docs/requisitos.md) · [`docs/`](./docs/)
- **Scripts da Base de Dados:** [`database/`](./database/)
- **Registos das Sprints:** [`sprints/sprint-1.md`](./sprints/sprint-1.md) · [`sprints/sprint-2.md`](./sprints/sprint-2.md) · [`sprints/sprint-3.md`](./sprints/sprint-3.md)

---

## 3. Documentação Técnica

### 3.1. Stack Tecnológica

<<<<<<< HEAD
| Camada             | Tecnologias                               | Finalidade                                                              |
| :----------------- | :---------------------------------------- | :---------------------------------------------------------------------- |
| **Frontend (SPA)** | React 19, TypeScript, Vite, Tailwind CSS  | Interface responsiva (computador, tablet e telemóvel)                   |
| **Backend (API)**  | Node.js 22, Express 5, TypeScript         | Endpoints REST em `/api`, sessão por cookie `HttpOnly` e RBAC           |
| **Base de Dados**  | PostgreSQL 14+ (`pg`, `pgcrypto`)         | Persistência relacional, integridade referencial e hash `bcrypt`        |
=======
| Camada             | Tecnologias                               | Finalidade                                                                     |
| :----------------- | :---------------------------------------- | :----------------------------------------------------------------------------- |
| **Frontend (SPA)** | React 18, TypeScript, Vite, Tailwind CSS  | Interface única responsiva (desktop e mobile) e acessível (WCAG 2.2)           |
| **Backend (API)**  | Node.js, Express, TypeScript (`NodeNext`) | Endpoints REST (`/api/*`), validação de sessão e autorização por perfil (RBAC) |
| **Base de Dados**  | PostgreSQL (`pg`, `pgcrypto`)             | Persistência relacional, integridade referencial, transacções e hash `bcrypt`  |
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

### 3.2. Estrutura do Repositório

```text
<<<<<<< HEAD
ES1_Lab2-main/
├── backend/
│   ├── src/
│   │   ├── config/        # Ligação ao PostgreSQL e leitura de variáveis de ambiente
│   │   ├── controllers/   # Lógica de cada módulo (auth, turmas, alunos, ocorrências, medidas, painel)
│   │   ├── middlewares/   # Autenticação por cookie, permissões por perfil e tratamento de erros
│   │   ├── routes/        # Rotas /api/* com as permissões de cada endpoint
│   │   ├── types/         # Extensões de tipos do Express
│   │   └── utils/         # Validações partilhadas e gestão do cookie de sessão
│   ├── test/              # Testes de integração (node:test)
│   └── .env.example       # Modelo de configuração (sem segredos)
├── database/              # create_database.sql, schema.sql e seed.sql (dados fictícios)
├── docs/                  # Requisitos, processo e diagramas
├── frontend/
│   └── src/
│       ├── components/    # Barra lateral, estados da aplicação e elementos de interface
│       ├── pages/         # Login, Painel, Turmas, Alunos, Ocorrências, Medidas e Histórico
│       └── services/      # Clientes HTTP por módulo
├── sprints/               # Registos de planeamento, revisão e retrospectiva
└── iniciar-linux.sh       # Arranque conjunto da API e do frontend (Linux)
=======
ES1_Lab2/
├── backend/
│   └── src/
│       ├── config/          # Ligação ao PostgreSQL e variáveis de ambiente
│       ├── controllers/     # Lógica de negócio REST por módulo (RF01, RF03–RF10)
│       ├── middlewares/     # Autenticação por token, permissões por perfil e erros
│       ├── routes/          # Definição das rotas /api/*
│       ├── types/           # Extensões de tipos TypeScript do Express
│       └── utils/           # Utilitários de autenticação e sessão
├── database/                # Scripts SQL de criação, esquema (DDL) e dados fictícios
├── docs/                    # Requisitos, acordo de processo e diagramas UML / ER
├── frontend/
│   └── src/
│       ├── components/      # Componentes partilhados e navegação acessível (Navbar)
│       ├── pages/           # Ecrãs da aplicação React (Alunos, Medidas, Histórico, etc.)
│       └── services/        # Clientes HTTP isolados por módulo
└── sprints/                 # Registos de planeamento, reuniões diárias, revisão e retrospectiva
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
```

### 3.3. Pré-requisitos

<<<<<<< HEAD
- **Node.js 22** (LTS) e npm. O backend declara `engines >= 22`.
- **PostgreSQL 14** ou superior, em execução.

### 3.4. Instalação e Execução Local (Linux, incluindo Linux Mint)

1. **Obter o projecto** e entrar na pasta:

   ```bash
   cd ES1_Lab2-main
   ```

2. **Criar a base de dados** (executar uma única vez; o utilizador `postgres` é o administrador do PostgreSQL):

   ```bash
   sudo -u postgres psql -f database/create_database.sql
   sudo -u postgres psql -d caderneta_digital -f database/schema.sql
   sudo -u postgres psql -d caderneta_digital -f database/seed.sql
   ```

   Se o PostgreSQL ainda não estiver instalado no Linux Mint: `sudo apt install postgresql`.

3. **Configurar o backend:**
=======
- **Node.js** 20 ou superior (LTS) e **npm**.
- **PostgreSQL** 14 ou superior instalado e em execução.

### 3.4. Instalação e Execução Local

1. **Clonar o repositório:**

   ```bash
   git clone https://github.com/gitarsenio/ES1_Lab2.git
   cd ES1_Lab2
   ```

2. **Criar e inicializar a base de dados PostgreSQL:**

   ```bash
   psql -U postgres -d postgres -f database/create_database.sql
   psql -U postgres -d caderneta_digital -f database/schema.sql
   psql -U postgres -d caderneta_digital -f database/seed.sql
   ```

3. **Configurar e iniciar o Backend (`http://localhost:3000`):**
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

   ```bash
   cd backend
   cp .env.example .env
<<<<<<< HEAD
   openssl rand -hex 32   # copie o resultado para JWT_SECRET em backend/.env
   nano .env              # DB_PASSWORD: a palavra-passe do utilizador postgres (ou o seu)
   npm ci
   ```

   Se o utilizador `postgres` não tiver palavra-passe, defina-a com `sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'escolha-uma';"`.

4. **Iniciar a API** (`http://localhost:3000`). Num terminal:

   ```bash
   cd backend
   npm run dev
   ```

   Confirme a ligação em `http://localhost:3000/api/health` (deve devolver HTTP `200` com `"status": "ok"`).

5. **Iniciar o frontend** (`http://localhost:5173`). Noutro terminal:

   ```bash
   cd frontend
   npm ci
   npm run dev
   ```

   Ou, com as duas partes: `./iniciar-linux.sh` (requer `backend/.env` já criado).

### 3.5. Execução dos Testes

Com a base de dados criada e preenchida e `backend/.env` configurado:

```bash
cd backend
npm test
```

Os testes criam e removem os seus próprios registos. Use uma base de testes se quiser preservar os dados de demonstração.

### 3.6. Build para Produção

```bash
cd backend && npm run build          # compila para backend/dist
cd ../frontend && npm run build      # gera frontend/dist
cd ../backend && npm start           # a API serve também o frontend compilado
```

Com `NODE_ENV=production` o cookie de sessão é marcado como `Secure`, pelo que deve ser servido sobre HTTPS.
=======
   # Edite backend/.env com a palavra-passe do seu PostgreSQL local e um JWT_SECRET seguro
   npm install
   npm run dev
   ```

   Para validar a ligação à base de dados, aceda a `http://localhost:3000/api/health` (deve devolver HTTP `200` com `"status": "connected"`).

4. **Instalar e iniciar o Frontend React (`http://localhost:5173`):**
   Num segundo terminal, a partir da raiz do projecto:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. **Compilação de verificação (antes de abrir Pull Requests):**
   ```bash
   cd backend && npm run build
   cd ../frontend && npm run build
   ```
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

---

## 4. Manual do Utilizador

### 4.1. Perfis de Acesso e Permissões

<<<<<<< HEAD
- **Administrador (`ADMIN`):** acesso completo a todos os turnos, turmas, alunos, ocorrências e medidas.
- **Coordenador de Turno (`COORDENADOR`):** lê e escreve apenas nas turmas, alunos, ocorrências e medidas do **seu turno**.
- **Direcção Escolar (`DIRECCAO`):** consulta todos os turnos e registos, sem permissão para criar, editar ou eliminar.

### 4.2. Contas Fictícias de Teste (`seed.sql`)

> **Protecção de Dados (Lei n.º 22/11):** todos os utilizadores, alunos, contactos e ocorrências da base de dados são **fictícios**.

| Perfil                   | E-mail                    | Palavra-passe    | Âmbito de Acesso             |
=======
- **Administrador (`ADMIN`):** Acesso completo a todos os turnos, turmas, alunos, ocorrências, medidas e histórico.
- **Coordenador de Turno (`COORDENADOR`):** Acesso de leitura e escrita restrito às turmas, alunos, ocorrências e medidas do **seu turno atribuído** (ex.: Manhã).
- **Direcção Escolar (`DIRECCAO`):** Acesso de **consulta (apenas leitura)** a todos os turnos e registos, sem permissão para criar, editar ou eliminar dados.

### 4.2. Contas Fictícias de Teste (`seed.sql`)

> **Proteção de Dados (Lei n.º 22/11):** Todos os utilizadores, alunos, contactos e ocorrências presentes na base de dados são **estritamente fictícios** para fins académicos.

| Perfil                   | E-mail Fictício           | Palavra-passe    | Âmbito de Acesso             |
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
| :----------------------- | :------------------------ | :--------------- | :--------------------------- |
| **Administrador**        | `admin@escola.test`       | `Admin@2026!`    | Global (todos os turnos)     |
| **Coordenador de Turno** | `coordenador@escola.test` | `Coord@2026!`    | Turno da Manhã               |
| **Direcção Escolar**     | `direccao@escola.test`    | `Direccao@2026!` | Consulta global (só leitura) |

<<<<<<< HEAD
Estas palavras-passe são apenas para ambiente de desenvolvimento. Altere-as antes de qualquer utilização real.

### 4.3. Fluxo Básico de Utilização

1. **Entrar:** aceda a `http://localhost:5173` e inicie sessão. Cada perfil entra no seu painel.
2. **Painel:** indicadores de alunos, turmas, ocorrências dos últimos 30 dias e medidas, com a lista das medidas vencidas ou a vencer nos próximos 7 dias.
3. **Turmas (RF03):** o coordenador cria, edita e remove turmas do seu turno. Uma turma só pode ser removida depois de os seus alunos serem transferidos ou removidos.
4. **Alunos (RF04):** pesquise por nome ou telefone, filtre por turma e estado, e registe alunos com até cinco telefones.
5. **Ocorrências (RF05–RF07):** registe uma ocorrência com vários alunos, incluindo de turmas diferentes, e com testemunhas ou intervenientes.
6. **Medidas (RF08–RF09):** aplique medidas aos alunos envolvidos, defina prazos e actualize o estado (`PENDENTE`, `EM_CURSO`, `CUMPRIDA`, `INCUMPRIDA`).
7. **Histórico (RF10):** a partir da listagem de alunos ou de medidas, abra o histórico cronológico de um aluno.

---

## 5. Estado dos Requisitos e Testes

### 5.1. Estado dos Requisitos

| Requisito                                   | Estado                                                                                      |
| :------------------------------------------ | :------------------------------------------------------------------------------------------ |
| RF01 Autenticação e perfis                  | Implementado. Sessão por cookie `HttpOnly`, RBAC em cada rota e na interface.               |
| RF02 Gestão de utilizadores                 | **Não implementado.** As contas são criadas na base de dados (`seed.sql`).                  |
| RF03 Turmas                                 | Implementado (turmas). Turnos, cursos e classes são carregados pelo `seed.sql`, sem CRUD.   |
| RF04 Alunos                                 | Implementado.                                                                               |
| RF05–RF07 Ocorrências, alunos e testemunhas | Implementado.                                                                               |
| RF08–RF09 Medidas                           | Implementado.                                                                               |
| RF10 Histórico do aluno                     | Implementado.                                                                               |
| RF11–RF13 Encarregados, contactos, reuniões | **Não implementado** (prioridade Média, fora do produto mínimo).                            |
| RF14 Relatórios                             | Parcial: indicadores no painel. Sem exportação.                                             |
| RF15 Lembretes                              | Parcial: medidas vencidas ou a vencer no painel (7 dias). Sem reuniões.                     |
| RF16 Filtros rápidos                        | Parcial: pesquisa e filtros em alunos, ocorrências e medidas.                               |

### 5.2. Testes Executados

- **Testes de integração (`npm test`):** 26 testes contra PostgreSQL 16. Cobrem autenticação, controlo por perfil, isolamento de turno do coordenador, turmas, alunos, ocorrências, medidas e painel.
- **Teste de interface (navegador headless):** 17 verificações de ponta a ponta com login dos três perfis, navegação pela barra lateral, criação de turma e de aluno, registo de ocorrência e vista móvel.
- **Compilação:** `tsc` sem erros no backend e no frontend; `vite build` concluído.

Não foram testados em navegadores além do Chromium headless, nem num ambiente de produção com HTTPS.

### 5.3. Fluxo de Contribuição (Git & Kanban)

- Toda a alteração é desenvolvida num ramo próprio (`feat/...` ou `chore/...`) criado a partir da `main` actualizada.
- Nenhuma pasta compilada (`dist/`), `node_modules/` nem ficheiro `.env` é enviado para o repositório.
- Todo o Pull Request referencia a respectiva issue (`Closes #n`) e exige revisão e aprovação (`Approve`) de outro membro antes do _merge_.
=======
### 4.3. Fluxo Básico de Utilização

1. **Autenticação:** Aceda a `http://localhost:5173` e inicie sessão com uma das contas fictícias acima.
2. **Navegação por Módulo:** Utilize a barra de navegação superior para alternar entre **Painel**, **Turmas**, **Alunos**, **Ocorrências** e **Medidas**.
3. **Gestão de Alunos (`RF04`):** Pesquise alunos por nome ou telefone, filtre por turma/estado e adicione ou edite registos com múltiplos contactos telefónicos.
4. **Aplicação e Acompanhamento de Medidas (`RF08`–`RF09`):** No separador **Medidas**, aplique medidas disciplinares ou pedagógicas aos alunos envolvidos em ocorrências, defina prazos de cumprimento e actualize o estado (`PENDENTE`, `EM_CURSO`, `CUMPRIDA`, `INCUMPRIDA`) com observações de acompanhamento.
5. **Consulta do Histórico Individual (`RF10`):** Clique no botão **Histórico** junto a qualquer aluno (na listagem de Alunos ou de Medidas) para consultar a linha cronológica de ocorrências, testemunhas e medidas aplicadas.

---

## 5. Relatório de Testes e Qualidade

### 5.1. Matriz de Verificação

| Área Testada                                     | Cenário de Teste                                                                                           | Resultado Esperado                                                                        | Estado                   |
| :----------------------------------------------- | :--------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- | :----------------------- |
| **Autenticação (`RF01`)**                        | Login válido, credenciais erradas, conta inactiva e persistência de sessão                                 | Token emitido; mensagens claras sem expor dados sensíveis; bloqueio `401`/`403`           | Concluído                |
| **Controlo por Perfil (RBAC)**                   | Acesso de `COORDENADOR` (Manhã) vs. `ADMIN` vs. `DIRECCAO` (só leitura)                                    | Coordenador filtrado ao seu turno; Direcção bloqueada em `POST`/`PUT`/`DELETE` (`403`)    | Concluído                |
| **Gestão de Alunos (`RF04`)**                    | Criar, editar, pesquisar por nome/telefone, filtrar por turma/estado e remover                             | Transacção SQL grava aluno + múltiplos telefones; `409` se tiver ocorrências              | Concluído                |
| **Gestão de Medidas (`RF08`–`RF09`)**            | Aplicar medida a aluno envolvido, validar `prazo >= data_aplicacao`, filtrar e actualizar estado           | Integridade referencial via `ocorrencia_aluno`, contadores por estado e bloqueio de turno | Concluído                |
| **Histórico do Aluno (`RF10`)**                  | Consulta cronológica individual de ocorrências, testemunhas e medidas do aluno                             | Ordenação cronológica decrescente e resumo de cumprimento por estado                      | Concluído                |
| **Turmas e Ocorrências (`RF03`, `RF05`–`RF07`)** | Gestão de turmas e registo de ocorrências com múltiplos alunos e testemunhas                               | Integridade referencial preservada                                                        | Em integração (Sprint 3) |
| **Responsividade e WCAG 2.2**                    | Ecrãs desktop (`1280px`) e telemóvel (`375px`), navegação por teclado (`Tab`/`Escape`) e contraste ≥ 4,5:1 | Sem quebra horizontal; rótulos `<label>` associados e foco visível                        | Concluído                |

### 5.2. Fluxo de Contribuição (Git & Kanban)

- Toda a alteração é desenvolvida num ramo próprio (`feat/...` ou `chore/...`) criado a partir da `main` actualizada.
- Nenhuma pasta compilada (`dist/`) nem ficheiro `.env` é enviado para o repositório.
- Todo o Pull Request referencia a respectiva issue (`Closes #n`) e exige revisão e aprovação (`Approve`) de outro membro antes do _merge_.
  //
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
