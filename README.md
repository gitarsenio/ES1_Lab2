# Caderneta Digital do Coordenador de Turno
**Aplicação publicada online: https://es1lab2-orpin.vercel.app

**Disciplina:** Engenharia de Software I, Laboratório #02
**Instituição:** ISPTEC (Instituto Superior Politécnico de Tecnologias e Ciências)
**Ano lectivo:** 2026/2027
**Turma:** M3
**Grupo:** 3
**Docente:** Judson Paiva

Aplicação web académica para apoiar o coordenador de turno na gestão de turmas, alunos, ocorrências disciplinares e pedagógicas, testemunhas, medidas aplicadas e histórico individual do aluno.

---

## Equipa

| Membro | Conta GitHub | Papel no Scrum | Responsabilidade técnica |
|---|---|---|---|
| Elidio Arsénio | [@gitarsenio](https://github.com/gitarsenio) | Scrum Master / Developer | Coordenação do fluxo Git/Kanban, RF04 (Alunos) e RF10 (Histórico do aluno) |
| Feidao Décimo | [@Feidao10](https://github.com/Feidao10) | Product Owner / Developer | Priorização do backlog, modelo lógico, RF08–RF09 (Medidas e acompanhamento) |
| Azael Emídio | [@AzaelEmidio](https://github.com/AzaelEmidio) | Developer | Modelo conceptual, base de dados PostgreSQL (`schema.sql` e `seed.sql`), RF03 (Turmas) |
| Margareth De Carvalho | [@margarethdecarvalho177-crypto](https://github.com/margarethdecarvalho177-crypto) | Developer | Interface React, UX e WCAG 2.2 (`Navbar`), RF05–RF07 (Ocorrências e testemunhas) |

**Quadro Kanban:** [github.com/users/gitarsenio/projects/9](https://github.com/users/gitarsenio/projects/9)

---

## Sobre o projeto

A aplicação é uma SPA em React ligada a uma API REST em Node.js, com base de dados PostgreSQL. O acesso é controlado por três perfis:

- **Administrador (`ADMIN`):** acesso completo a todos os turnos.
- **Coordenador de Turno (`COORDENADOR`):** lê e escreve apenas nas turmas, alunos, ocorrências e medidas do seu turno.
- **Direcção Escolar (`DIRECCAO`):** consulta todos os turnos, sem criar, editar ou eliminar registos.

### Estado dos requisitos

| Requisito | Estado |
|---|---|
| RF01 Autenticação e perfis | Implementado (sessão por cookie `HttpOnly`, RBAC) |
| RF02 Gestão de utilizadores | Não implementado (contas criadas via `seed.sql`) |
| RF03 Turmas | Implementado |
| RF04 Alunos | Implementado |
| RF05–RF07 Ocorrências, alunos e testemunhas | Implementado |
| RF08–RF09 Medidas | Implementado |
| RF10 Histórico do aluno | Implementado |
| RF11–RF13 Encarregados, contactos e reuniões | Não implementado (fora do produto mínimo) |
| RF14 Relatórios | Parcial (indicadores no painel, sem exportação) |
| RF15 Lembretes | Parcial (medidas vencidas ou a vencer em 7 dias) |
| RF16 Filtros rápidos | Parcial (pesquisa e filtros em alunos, ocorrências e medidas) |

---

## Stack tecnológica

| Camada | Tecnologias |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js 22, Express 5, TypeScript |
| Base de dados | PostgreSQL 14+, extensão `pgcrypto` (hash bcrypt) |

---

## Estrutura do repositório

```
ES1_Lab2/
├── backend/
│   ├── src/
│   │   ├── config/        # Ligação ao PostgreSQL e variáveis de ambiente
│   │   ├── controllers/   # Lógica de cada módulo
│   │   ├── middlewares/   # Autenticação, permissões por perfil e erros
│   │   ├── routes/        # Rotas /api/* com as permissões de cada endpoint
│   │   ├── types/         # Extensões de tipos do Express
│   │   └── utils/         # Validações e gestão do cookie de sessão
│   ├── test/              # Testes de integração (node:test)
│   └── .env.example       # Modelo de configuração (sem segredos)
├── database/              # create_database.sql, schema.sql e seed.sql
├── docs/                  # Requisitos, processo e diagramas
├── frontend/
│   └── src/
│       ├── components/    # Barra de navegação, estados e elementos de interface
│       ├── pages/         # Login, Painel, Turmas, Alunos, Ocorrências, Medidas e Histórico
│       └── services/      # Clientes HTTP por módulo
├── sprints/               # Registos das sprints
└── iniciar-linux.sh       # Arranque conjunto da API e do frontend (Linux)
```

---

## Pré-requisitos

- **Node.js 22** ou superior, com npm (o backend exige `>=22`).
- **PostgreSQL 14** ou superior, em execução.

---

## Instalação e execução local

### 1. Obter o projeto

```bash
git clone https://github.com/gitarsenio/ES1_Lab2.git
cd ES1_Lab2
```

### 2. Criar a base de dados

O utilizador `postgres` é o administrador do PostgreSQL. Execute uma única vez:

```bash
sudo -u postgres psql -f database/create_database.sql
sudo -u postgres psql -d caderneta_digital -f database/schema.sql
sudo -u postgres psql -d caderneta_digital -f database/seed.sql
```

Se o PostgreSQL não estiver instalado no Linux Mint ou no Ubuntu: `sudo apt install postgresql`.

### 3. Configurar o backend

```bash
cd backend
cp .env.example .env
openssl rand -hex 32   # copie o resultado para JWT_SECRET no .env
```

Edite `backend/.env`:

```env
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=caderneta_digital
DB_USER=postgres
DB_PASSWORD=<palavra-passe do utilizador postgres>
DB_SSL=false
JWT_SECRET=<chave gerada no passo anterior, com 32 caracteres ou mais>
```

Se o utilizador `postgres` não tiver palavra-passe, defina uma com:

```bash
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'escolha-uma';"
```

Depois instale as dependências:

```bash
npm ci
```

### 4. Iniciar a API

```bash
cd backend
npm run dev
```

Verifique em `http://localhost:3000/api/health`. A resposta deve ser HTTP `200` com `"status": "ok"`.

### 5. Iniciar o frontend

Num segundo terminal:

```bash
cd frontend
npm ci
npm run dev
```

Acesse `http://localhost:5173`.

**Alternativa (Linux):** com `backend/.env` já criado, execute `./iniciar-linux.sh` na raiz para iniciar a API e o frontend juntos.

---

## Contas de demonstração

Criadas pelo `seed.sql`. Todos os utilizadores, alunos, contactos e ocorrências são **fictícios**, para fins académicos (Lei n.º 22/11).

| Perfil | E-mail | Palavra-passe | Âmbito |
|---|---|---|---|
| Administrador | `admin@escola.test` | `Admin@2026!` | Todos os turnos |
| Coordenador de Turno | `coordenador@escola.test` | `Coord@2026!` | Turno da Manhã |
| Direcção Escolar | `direccao@escola.test` | `Direccao@2026!` | Consulta global (só leitura) |

> **Atenção:** estas palavras-passe são apenas para desenvolvimento. Altere-as, ou não carregue o `seed.sql`, antes de qualquer implantação pública.

---

## Manual do utilizador
1. Aceda à aplicação (URL público ou local) e inicie sessão com uma das contas fictícias de teste (Administrador, Coordenador de Turno ou Direcção Escolar).
2. No menu lateral, utilize **Turmas** e **Alunos** para criar, editar ou pesquisar registos.
3. Em **Ocorrências**, registe acontecimentos associando um ou vários alunos e respectivas testemunhas.
4. Em **Medidas**, aplique medidas ligadas a uma ocorrência e actualize o estado de cumprimento.
5. Abra a ficha de qualquer aluno para consultar o seu histórico cronológico completo.

## Testes

Com a base de dados criada e o `backend/.env` configurado:

```bash
cd backend
npm test
```

Os testes criam e removem os seus próprios registos. Use uma base de testes se quiser preservar os dados de demonstração.

Testes executados até à data: **26 testes de integração** contra PostgreSQL 16, cobrindo autenticação, controlo por perfil, isolamento de turno, turmas, alunos, ocorrências, medidas e painel. Também foram feitas verificações de interface no navegador headless (login dos três perfis, criação de turma e aluno, registo de ocorrência e vista móvel).

---

## Compilação para produção

```bash
cd backend && npm run build       # gera backend/dist
cd ../frontend && npm run build   # gera frontend/dist
cd ../backend && npm start        # a API também serve o frontend compilado
```

Com `NODE_ENV=production`, o cookie de sessão é marcado como `Secure`, por isso a aplicação deve ser servida sobre HTTPS.

---

## Fluxo de contribuição (Git e Kanban)

- Cada alteração é desenvolvida num ramo próprio (`feat/...` ou `chore/...`), criado a partir da `main` atualizada.
- Não se enviam para o repositório pastas compiladas (`dist/`), `node_modules/` nem ficheiros `.env`.
- Cada Pull Request referencia a respetiva issue (`Closes #n`) e precisa de aprovação de outro membro antes do *merge*.

---

## Documentação

- Requisitos, casos de uso e modelos de dados: [`docs/`](docs/)
- Acordo de processo: [`docs/processo.md`](docs/processo.md)
- Registos das sprints: [`sprints/`](sprints/)
- Alterações: [`ALTERACOES.md`](ALTERACOES.md)
- 
