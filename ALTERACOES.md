# Alterações desta versão

Esta versão completa o projecto a partir do estado da Sprint 3 e corrige os problemas de integração encontrados na auditoria. Não foi alterado o modelo de dados: `database/schema.sql` e `database/seed.sql` são os mesmos, por isso não há migrations a executar.

## Backend

- **Ocorrências:** o módulo estava escrito mas não estava registado em `app.ts`, pelo que `/api/ocorrencias` devolvia 404. Está agora registado.
- **Turmas (RF03):** novo módulo com `GET /api/turmas`, `GET /api/turmas/opcoes`, `POST`, `PUT` e `DELETE`. O coordenador gere apenas as turmas do seu turno. Uma turma com alunos não pode ser removida (409). O antigo `GET /api/alunos/turmas` foi retirado porque duplicava a listagem.
- **Painel:** novo `GET /api/painel/resumo` com contagens, medidas vencidas ou a vencer nos próximos 7 dias e as últimas ocorrências, filtradas pelo perfil.
- **Remoção de aluno:** com ocorrências registadas devolve 409 com mensagem explicativa, em vez do 400 genérico anterior.
- **Autenticação:** a protecção é aplicada rota a rota (antes um `router.use` afectava todos os pedidos `/api`). A sessão inclui o nome do turno. O token deixou de transportar o perfil, que continua a ser lido da base de dados em cada pedido. O login compara sempre um hash, mesmo quando o e-mail não existe.
- **Histórico do aluno:** reescrito sem a lógica de identificação de utilizador que testava vários campos; o SQL e as respostas mantêm-se.
- **Health:** deixa de expor o nome da base de dados.
- **Cabeçalhos:** `Permissions-Policy` é enviada como cabeçalho HTTP.

## Frontend

- Navegação em barra lateral, com menu em gaveta no telemóvel (Escape fecha e devolve o foco).
- Painel com indicadores reais, em vez do ecrã estático anterior.
- Página de Turmas com criação, edição e remoção.
- O cliente HTTP deixou de ter uma segunda definição de `alunosApi` com um caminho errado.
- Retirada a `<meta>` de Permissions-Policy (sem efeito como meta).

## Testes

- `backend/test/api.test.ts`: 26 testes de integração contra PostgreSQL, a percorrer autenticação, perfis, turmas, alunos, ocorrências, medidas e painel. Executar com `npm test` a partir de `backend/`, com `backend/.env` configurado e a base de dados criada e preenchida.
- Os testes criam e removem os seus próprios dados, mas devem correr numa base de testes e não na base usada no dia a dia.

## Limitações conhecidas

- As páginas de Medidas e de Histórico do aluno mantêm o layout anterior. A barra lateral e os estilos globais foram adaptados, mas não foi feita uma revisão visual completa destas duas páginas.
- A remoção de alunos, turmas e medidas usa `window.confirm` em vez de um diálogo próprio.
- Não há migrations: a base de dados é criada com `schema.sql` e `seed.sql`, como antes.
