# Caderneta Digital do Coordenador de Turno

**Disciplina:** Engenharia de Software I — Laboratório #02 (ISPTEC)  
**Ano lectivo:** 2026/2027  
**Turma:** M3  
**Grupo:** 3  
**Docente:** Judson Paiva

Aplicação web académica para apoiar o coordenador de turno na gestão de turmas, alunos, ocorrências disciplinares e pedagógicas, testemunhas, medidas aplicadas e histórico individual do estudante.

> **Estado actual:** SPA React (Vite, TypeScript, Tailwind CSS) ligada a uma API REST (Node.js, Express, TypeScript) e a uma base de dados PostgreSQL. Estão implementados os requisitos RF01 e RF03 a RF10, bem como o painel de indicadores (RF14–RF15, versão mínima). Ver a secção 5 para o detalhe e os testes executados.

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

| Camada             | Tecnologias                               | Finalidade                                                              |
| :----------------- | :---------------------------------------- | :---------------------------------------------------------------------- |
| **Frontend (SPA)** | React 19, TypeScript, Vite, Tailwind CSS  | Interface responsiva (computador, tablet e telemóvel)                   |
| **Backend (API)**  | Node.js 22, Express 5, TypeScript         | Endpoints REST em `/api`, sessão por cookie `HttpOnly` e RBAC           |
| **Base de Dados**  | PostgreSQL 14+ (`pg`, `pgcrypto`)         | Persistência relacional, integridade referencial e hash `bcrypt`        |

### 3.2. Estrutura do Repositório

```text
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
```

### 3.3. Pré-requisitos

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

   ```bash
   cd backend
   cp .env.example .env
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

---

## 4. Manual do Utilizador

### 4.1. Perfis de Acesso e Permissões

- **Administrador (`ADMIN`):** acesso completo a todos os turnos, turmas, alunos, ocorrências e medidas.
- **Coordenador de Turno (`COORDENADOR`):** lê e escreve apenas nas turmas, alunos, ocorrências e medidas do **seu turno**.
- **Direcção Escolar (`DIRECCAO`):** consulta todos os turnos e registos, sem permissão para criar, editar ou eliminar.

### 4.2. Contas Fictícias de Teste (`seed.sql`)

> **Protecção de Dados (Lei n.º 22/11):** todos os utilizadores, alunos, contactos e ocorrências da base de dados são **fictícios**.

| Perfil                   | E-mail                    | Palavra-passe    | Âmbito de Acesso             |
| :----------------------- | :------------------------ | :--------------- | :--------------------------- |
| **Administrador**        | `admin@escola.test`       | `Admin@2026!`    | Global (todos os turnos)     |
| **Coordenador de Turno** | `coordenador@escola.test` | `Coord@2026!`    | Turno da Manhã               |
| **Direcção Escolar**     | `direccao@escola.test`    | `Direccao@2026!` | Consulta global (só leitura) |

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
