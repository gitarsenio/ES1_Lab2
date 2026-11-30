# Registo da Sprint 2

**Período:** 28 de Novembro a 1 de Dezembro de 2026 (Semanas 3 e 4 simuladas)  
**Equipa:** Elidio Arsénio (SM/Dev), Feidao Décimo (PO/Dev), Azael Emídio (Dev), Margareth De Carvalho (Dev)

---

## Planeamento da Sprint 2 (28/11/2026)

### Objectivo da Sprint 2
Consolidar o código unificado na `main`, modelar e criar a base de dados PostgreSQL nas suas três fases (conceptual, lógica e física) com dados fictícios e integrar a base de dados ao sistema unificado (autenticação por perfil e estrutura inicial), entregando uma versão funcional demonstrável no fim da sprint.

### Organização por Semana Simulada
* **Semana 3 (28 e 29 de Novembro):** Fechar a estrutura unificada (`#3`) e concluir as três fases da modelação e criação da base de dados PostgreSQL:
  * **Azael Emídio:** Desenho Conceptual (entidades, atributos e relacionamentos).
  * **Feidao Décimo:** Desenho Lógico (diagrama relacional com chaves primárias e estrangeiras).
  * **Elidio Arsénio:** Desenho Físico (scripts `database/schema.sql` e `database/seed.sql` no PostgreSQL com dados fictícios) e fecho da integração do código unificado (`#3`).
  * **Margareth De Carvalho:** Preparação da interface de autenticação e validação dos endpoints de integração com a API.
* **Semana 4 (30 de Novembro e 1 de Dezembro):** Integrar a base de dados criada ao backend e frontend do sistema unificado, testar localmente (computador e telemóvel) e demonstrar o incremento na Revisão da Sprint.

### Issues Escolhidas para a Sprint 2
* `#3` — Criar estrutura inicial do projecto *(transitada da Sprint 1 — unificação do código e actualização do `README.md`)*
* `#16` — Modelar base de dados (conceptual, lógico e físico) e criar scripts SQL (`schema.sql` e `seed.sql`)
* `#15` — Integrar a base de dados PostgreSQL ao sistema unificado (autenticação por perfil e rotas iniciais)

---

## Reuniões Diárias

### 28/11/2026 (Semana 3 — Dia 1)

- **Elidio Arsénio:**
  - **O que fiz:** Unifiquei localmente a base de código do projecto, preparei a actualização do `README.md` e abri o planeamento da Sprint 2.
  - **O que vou fazer:** Concluir o Pull Request da `#3` e iniciar o desenho físico da base de dados (`database/schema.sql` e `database/seed.sql`) assim que os modelos conceptual e lógico forem validados.
  - **Impedimentos:**Aguardar o rascunho do desenho conceptual e do desenho lógico, para poder fechar o desenho físico.

- **Azael Emídio:**
  - **O que fiz:** Alinhei a arquitectura unificada do repositório com a equipa e revi os requisitos levantados na Sprint 1.
  - **O que vou fazer:** Elaborar o desenho conceptual da base de dados (entidades, atributos e relacionamentos) a partir de `docs/requisitos.md`.
  - **Impedimentos:** Nenhum.

- **Feidao Décimo:**
  - **O que fiz:** Validei os requisitos e prioridades do produto mínimo para o arranque da Sprint 2.
  - **O que vou fazer:** Elaborar o desenho lógico da base de dados com base no modelo conceptual.
  - **Impedimentos:** Aguardar o rascunho do desenho conceptual para fechar o desenho lógico.

- **Margareth De Carvalho:**
  - **O que fiz:** Partilhei os ficheiros da interface de login para a unificação do código.
  - **O que vou fazer:** Preparar a ligação do ecrã de login e dos perfis de utilizador à API do sistema unificado e rever o PR da estrutura.
  - **Impedimentos:** Nenhum.
  - 
### 29/11/2026 (Semana 3 — Dia 2)

- **Elidio Arsénio:**
  - **O que fiz:** Coordenei o alinhamento da equipa como Scrum Master, analisei as inconsistências entre os modelos conceptual e lógico e defini a abordagem de modelação incremental da base de dados (iniciando na Sprint 2 com Autenticação e Perfis — entidades `PERFIL` e `UTILIZADOR` em notação de Chen) para desbloquear a entrega sem comprometer o prazo da sprint.
  - **O que vou fazer:** Validar os diagramas conceptual e lógico actualizados, implementar o desenho físico (`database/schema.sql`, `database/seed.sql` com os 3 perfis e dados fictícios e `database/README.md`) e ligar o backend ao PostgreSQL.
  - **Impedimentos:** Inconsistências iniciais entre os modelos conceptual e lógico e erro de formato ao importar o diagrama no Draw.io (ultrapassados com a definição do escopo incremental e da estrutura em notação de Chen).

- **Azael Emídio:**
  - **O que fiz:** Trabalhei no desenho conceptual da base de dados, mas não o concluí hoje devido a inconsistências encontradas na definição de entidades e relacionamentos face aos requisitos.
  - **O que vou fazer:** Finalizar o diagrama conceptual em notação de Chen no Draw.io (`docs/modelo-conceptual.drawio` e `docs/modelo-conceptual.png`) alinhado ao escopo incremental (`PERFIL` e `UTILIZADOR`) e apoiar a integração do backend.
  - **Impedimentos:** Inconsistências nas entidades e cardinalidades iniciais e ajustes no ficheiro `.drawio`.

- **Feidao Décimo:**
  - **O que fiz:** Iniciei o desenho lógico da base de dados, mas não o fechei hoje devido a divergências no mapeamento das tabelas e chaves estrangeiras em relação ao modelo conceptual.
  - **O que vou fazer:** Alinhar e concluir o desenho lógico (`docs/modelo-logico.png`) com base no modelo conceptual fechado, ajustar a *issue* de modelação no quadro `caderneta` e participar nas revisões de código.
  - **Impedimentos:** Aguardar o alinhamento final do desenho conceptual para concluir o mapeamento lógico sem divergências.

- **Margareth De Carvalho:**
  - **O que fiz:** Sem avanço registado nas tarefas técnicas hoje.
  - **O que vou fazer:** Retomar a ligação do ecrã de autenticação e dos 3 perfis de acesso à API assim que a base de dados estiver ligada ao backend e validar a interface em computador e telemóvel.
  - **Impedimentos:** Indisponibilidade no dia de hoje.

- **Decisão técnica do dia:** A equipa acordou aplicar uma estratégia de **modelação incremental da base de dados**, fechando na Sprint 2 as entidades do módulo de autenticação e perfis (`PERFIL` e `UTILIZADOR`) nas três fases (conceptual, lógico e físico) com ligação real ao sistema, e expandindo o esquema para turmas, alunos, ocorrências e medidas nas sprints seguintes.



### 30/11/2026 (Semana 4 — Dia 3)

- **Elidio Arsénio:**
  - **O que fiz:** Concluí o desenho físico da base de dados (`database/schema.sql`, `database/seed.sql` com dados fictícios e `database/README.md`), validei a execução dos scripts no PostgreSQL (`psql`) e preparei a integração da autenticação real e dos perfis no backend e frontend do projecto unificado (`#16` e `#15`).
  - **O que vou fazer:** Integrar os ficheiros finais da base de dados e da autenticação na `main` via Pull Request, executar os testes finais de ponta a ponta (computador e telemóvel) e conduzir a Revisão, Retrospectiva e Medidas de Fluxo no fecho da Sprint 2 (01/12).
  - **Impedimentos:** Configuração inicial da autenticação *peer* do PostgreSQL no Linux (resolvida) e alinhamento final antes do *merge* do projecto completo.

- **Azael Emídio:**
  - **O que fiz:** Concluí o desenho conceptual da base de dados no Draw.io (`modelo conceptual / diagrama ER`) alinhado aos requisitos do sistema (`#16`).
  - **O que vou fazer:** Rever o Pull Request de integração final da base de dados e da autenticação (`#15`) e apoiar os testes locais antes da demonstração.
  - **Impedimentos:** Nenhum.

- **Feidao Décimo:**
  - **O que fiz:** Concluí o desenho lógico da base de dados no Draw.io (tabelas, chaves primárias e estrangeiras) em conformidade com o modelo conceptual (`#16`).
  - **O que vou fazer:** Validar os critérios de aceitação das *issues* `#16` e `#15`, participar nas revisões de código e preparar a demonstração da Sprint 2.
  - **Impedimentos:** Nenhum.

- **Margareth De Carvalho:**
  - **O que fiz:** Avancei na preparação e adaptação da interface de login e do controlo de acesso para os três perfis fictícios (Administrador, Coordenador de Turno e Direcção Escolar) (`#15`).
  - **O que vou fazer:** Validar a integração final do ecrã de autenticação com a API e testar a responsividade da aplicação no computador e no telemóvel para o fecho da Sprint 2.
  - **Impedimentos:** Aguardar o *merge* final dos scripts SQL e dos endpoints de autenticação na `main` para concluir os testes integrados.

- **Ponto de situação do dia:** A modelação da base de dados nas três fases (conceptual, lógica e física) foi concluída (`#16`). A integração final do código do projecto actualizado (BD + autenticação por perfis — `#15`) será consolidada por Pull Request no fecho da Sprint 2 (01/12).



