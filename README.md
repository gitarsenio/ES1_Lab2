# Caderneta Digital do Coordenador de Turno

**Disciplina:** Engenharia de Software I — Laboratório #02 (ISPTEC)  
**Ano lectivo:** 2026/2027  
**Turma:** M3  
**Grupo:** 3  
**Docente:** Judson Paiva

Aplicação web académica desenvolvida para apoiar o coordenador de turno na gestão e no acompanhamento de turmas, alunos, ocorrências disciplinares/pedagógicas, testemunhas, medidas aplicadas e histórico individual do estudante.

> **Estado actual (Sprint 3 — Produto Mínimo):** Arquitectura consolidada como **SPA React (Vite + TypeScript + Tailwind CSS)** ligada a uma **API REST (Node.js + Express + TypeScript)** e base de dados **PostgreSQL**. Inclui autenticação com controlo de acesso por perfil (`RF01`), gestão de alunos (`RF04`), aplicação e acompanhamento de medidas (`RF08`–`RF09`) e histórico individual do aluno (`RF10`) em integração contínua via Pull Requests revistos.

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

| Camada             | Tecnologias                               | Finalidade                                                                     |
| :----------------- | :---------------------------------------- | :----------------------------------------------------------------------------- |
| **Frontend (SPA)** | React 18, TypeScript, Vite, Tailwind CSS  | Interface única responsiva (desktop e mobile) e acessível (WCAG 2.2)           |
| **Backend (API)**  | Node.js, Express, TypeScript (`NodeNext`) | Endpoints REST (`/api/*`), validação de sessão e autorização por perfil (RBAC) |
| **Base de Dados**  | PostgreSQL (`pg`, `pgcrypto`)             | Persistência relacional, integridade referencial, transacções e hash `bcrypt`  |

### 3.2. Estrutura do Repositório

```text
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
```

### 3.3. Pré-requisitos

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

   ```bash
   cd backend
   cp .env.example .env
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

---

## 4. Manual do Utilizador

### 4.1. Perfis de Acesso e Permissões

- **Administrador (`ADMIN`):** Acesso completo a todos os turnos, turmas, alunos, ocorrências, medidas e histórico.
- **Coordenador de Turno (`COORDENADOR`):** Acesso de leitura e escrita restrito às turmas, alunos, ocorrências e medidas do **seu turno atribuído** (ex.: Manhã).
- **Direcção Escolar (`DIRECCAO`):** Acesso de **consulta (apenas leitura)** a todos os turnos e registos, sem permissão para criar, editar ou eliminar dados.

### 4.2. Contas Fictícias de Teste (`seed.sql`)

> **Proteção de Dados (Lei n.º 22/11):** Todos os utilizadores, alunos, contactos e ocorrências presentes na base de dados são **estritamente fictícios** para fins académicos.

| Perfil                   | E-mail Fictício           | Palavra-passe    | Âmbito de Acesso             |
| :----------------------- | :------------------------ | :--------------- | :--------------------------- |
| **Administrador**        | `admin@escola.test`       | `Admin@2026!`    | Global (todos os turnos)     |
| **Coordenador de Turno** | `coordenador@escola.test` | `Coord@2026!`    | Turno da Manhã               |
| **Direcção Escolar**     | `direccao@escola.test`    | `Direccao@2026!` | Consulta global (só leitura) |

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
