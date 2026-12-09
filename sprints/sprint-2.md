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
  - **Impedimentos:** Aguardar o rascunho do desenho conceptual e do desenho lógico para poder fechar o desenho físico.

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
  - **O que fiz:** Concluí o desenho conceptual da base de dados no Draw.io (modelo conceptual / diagrama ER) alinhado aos requisitos do sistema (`#16`).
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

### 01/12/2026 (Semana 4 — Fecho da Sprint 2)

- **Elidio Arsénio:**
  - **O que fiz:** Integrei a versão final da base de dados PostgreSQL e do módulo **RF01 (Autenticação e Perfis)** na `main` via Pull Request (`#15`), actualizei o `README.md`, `docs/requisitos.md`, `processo.md` e `sprints/sprint-2.md` e preparei a etiqueta `sprint-2`.
  - **O que vou fazer:** Concluir o fecho no quadro Kanban (`caderneta`), publicar a etiqueta `sprint-2` e abrir o planeamento da Sprint 3 amanhã (02/12).
  - **Impedimentos:** Conflito inicial de histórico Git local na sincronização com a `main` (resolvido criando ramo limpo a partir de `origin/main`).

- **Azael Emídio:**
  - **O que fiz:** Executei testes locais completos sobre a integração PostgreSQL + API + frontend e efectuei revisão de Pull Request na Sprint 2.
  - **O que vou fazer:** Iniciar a expansão do modelo de dados e a implementação do módulo de gestão de turmas e alunos (`RF03` e `RF04`) na Sprint 3.
  - **Impedimentos:** Nenhum.

- **Feidao Décimo:**
  - **O que fiz:** Testei e validei os critérios de aceitação do **RF01** e dos **Requisitos Não Funcionais (RNF01–RNF11)** em computador e telemóvel, participei na revisão de PR e validei o incremento na Revisão da Sprint.
  - **O que vou fazer:** Priorizar e preparar as *issues* da Sprint 3 no quadro `caderneta`.
  - **Impedimentos:** Nenhum.

- **Margareth De Carvalho:**
  - **O que fiz:** Validei a integração final do ecrã de login e da área inicial autenticada com os três perfis fictícios (usabilidade, acessibilidade e responsividade em desktop e mobile) e revi Pull Request de colega.
  - **O que vou fazer:** Desenvolver as interfaces de gestão de turmas e alunos na Sprint 3.
  - **Impedimentos:** Nenhum.

---

## Revisão da Sprint 2 (01/12/2026)

* **O que foi demonstrado:**
  * Estrutura unificada do projecto consolidada na `main` com `README.md` actualizado (`#3`).
  * Modelação incremental da base de dados PostgreSQL concluída nas três fases — conceptual, lógica e física (`database/schema.sql`, `database/seed.sql` e `database/README.md`) (`#16`).
  * Módulo **RF01 — Autenticação e Perfis** integrado e testado ponta-a-ponta com PostgreSQL (`#15`): login com validação no servidor e hash de palavras-passe, redireccionamento sem sessão, encerramento de sessão e área inicial autenticada para os três perfis fictícios (`Administrador`, `Coordenador de Turno` e `Direcção Escolar`).
  * **Requisitos Não Funcionais (RNF01–RNF11)** verificados: rótulos claros e mensagens de erro construtivas (RNF01–RNF03), contraste e navegação por teclado (RNF04–RNF06), responsividade em computador e telemóvel (RNF07), execução local documentada (RNF08), segurança com hash e RBAC (RNF09–RNF10) e uso exclusivo de dados fictícios em conformidade com a Lei n.º 22/11 (RNF11).
  * **Âmbito entregue:** De acordo com a decisão técnica de 29/11/2026, esta entrega fecha integralmente o RF01 e os RNFs aplicáveis; os módulos operacionais de gestão escolar (turmas, alunos, ocorrências, medidas e histórico) serão desenvolvidos incrementalmente nas Sprints 3 a 5.
* **Demonstração ao coordenador de turno:** Enviada demonstração curta (capturas de ecrã / vídeo curto) no grupo de WhatsApp a apresentar o login e a área autenticada pelos perfis em computador e telemóvel.
* **Retorno recebido:** Sem retorno do coordenador de turno até ao fecho da sprint; o *Product Owner* (Feidao Décimo) validou o incremento em representação do coordenador de turno, aprovando o RF01 e os RNFs testados e priorizando a gestão de turmas, alunos e arranque das ocorrências para a Sprint 3.

---

## Retrospectiva da Sprint 2 (01/12/2026)

* **O que correu bem:**
  * A adopção da modelação incremental da base de dados (29/11) desbloqueou a equipa e garantiu um incremento 100% funcional e testado no PostgreSQL dentro do prazo da sprint.
  * Todos os membros contribuíram nas três frentes (modelação, integração/interface, testes e documentação) usando ramos e Pull Requests.
* **O que correu menos bem:**
  * Divergências iniciais entre os modelos conceptual e lógico atrasaram a passagem para o desenho físico e a integração final.
  * O uso de uma cópia extraída por ZIP fora do clone Git gerou conflito de histórico no último dia, reforçando a necessidade de trabalhar sempre a partir de `git clone`.
* **Acções de melhoria para a Sprint 3:**
  1. Trabalhar exclusivamente em repositórios clonados via `git clone` e actualizar sempre com `git pull origin main` antes de criar novos ramos.
  2. Acordar em conjunto o contrato de tabelas e endpoints da API no 1.º dia da Sprint 3 antes de dividir o desenvolvimento.
  3. Abrir os Pull Requests das funcionalidades até ao 2.º dia da sprint para evitar acumulação de revisões e testes no fecho.
* **Actualização de «Desafio a vigiar»:** Secção actualizada no ficheiro `processo.md` com o balanço da Sprint 2.

---

## Contribuições e Revisões da Equipa (Sprint 2)

| Membro | Contribuição Principal | Revisão Efectuada a Colega |
| :--- | :--- | :--- |
| **Elidio Arsénio** | Unificação na `main` (`#3`), desenho físico SQL (`#16`), integração do backend/RF01 (`#15`) e registos da Sprint 2 | Revisão de PR de colega na Sprint 2 |
| **Feidao Décimo** | Desenho lógico da BD (`#16`), testes de aceitação do RF01/RNFs e Revisão da Sprint | Revisão de PR de colega na Sprint 2 |
| **Azael Emídio** | Desenho conceptual da BD (`#16`) e testes locais integrados com PostgreSQL | Revisão de PR de colega na Sprint 2 |
| **Margareth De Carvalho** | Interface de login e área autenticada por perfil (`#15`) e testes de usabilidade, acessibilidade e responsividade | Revisão de PR de colega na Sprint 2 |

---

## Medidas de Fluxo — Sprint 2 (Actividade 13)

| Medida de Fluxo | Valor na Sprint 2 | Observação |
| :--- | :--- | :--- |
| **Trabalho em curso máximo (WIP)** | 3 itens em `In progress` | Limite WIP = 3 respeitado no quadro `caderneta`. |
| **Débito (*Throughput*)** | 3 *issues* concluídas | `#3`, `#16` e `#15` concluídas dentro da Sprint 2. |
| **Idade do item mais antigo em curso** | 0 dias | Nenhum item da Sprint 2 ficou pendente em `In progress` no fecho (01/12/2026). |
| **Tempo de ciclo (*Cycle Time*)** | `#3`: 2 dias · `#16`: 3 dias · `#15`: 2 dias | Média aproximada de 2,3 dias reais entre início em `In progress` e `Done`. |

**Interpretação:** A equipa manteve o limite WIP = 3 e fechou as 3 *issues* planeadas da Sprint 2 (`#3`, `#16` e `#15`), entregando o módulo RF01 e os respectivos RNFs integrados no PostgreSQL. O tempo de ciclo mais longo da `#16` (3 dias) reflecte o desalinhamento inicial entre os modelos conceptual e lógico, resolvido com a decisão de modelação incremental. Na Sprint 3, definir previamente o esquema SQL e os endpoints no arranque da sprint permitirá reduzir o tempo de ciclo e aumentar o débito.
