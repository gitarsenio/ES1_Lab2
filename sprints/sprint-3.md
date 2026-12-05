# Sprint 3 (02/12/2026 a 05/12/2026 — Semanas 5 e 6 Simuladas)

## Planeamento da Sprint 3

* **Objectivo da Sprint:** Concluir os módulos restantes do Produto Mínimo Obrigatório (`RF03` a `RF10`) na arquitectura React (SPA) + Express + PostgreSQL, garantindo persistência relacional, controlo de acesso por perfil (`ADMIN`, `COORDENADOR`, `DIRECCAO`) e interface responsiva e acessível (WCAG 2.2).
* **Limite de Trabalho em Curso (Kanban):** Máximo de **3 cartões** em `In progress` simultaneamente no quadro `caderneta`.
* **Issues Seleccionadas (Produto Mínimo):**
  * Base de Dados (`schema.sql` / `seed.sql`) e Modelos Conceptual/Lógico (`RF03`–`RF10`) — **Azael Emídio** & **Feidao Décimo**
  * Unificação da Interface React (SPA), Navegação por Perfil e Acessibilidade WCAG 2.2 — **Margareth De Carvalho**
  * `[RF03]` Gestão de Estrutura Escolar e Turmas — **Azael Emídio**
  * `[RF04]` Gestão de Alunos por Turma e Contactos Telefónicos — **Elidio Arsénio**
  * `[RF05–RF07]` Registo de Ocorrências com Múltiplos Alunos e Testemunhas — **Margareth De Carvalho**
  * `[RF08–RF09]` Aplicação e Acompanhamento do Estado de Medidas — **Feidao Décimo**
  * `[RF10]` Consulta do Histórico Cronológico Individual do Aluno — **Elidio Arsénio**

---

## Reuniões Diárias

### 02/12/2026 (Semana 5 — Dia 1)

* **Elidio Arsénio (Scrum Master / Developer):**
  * **O que fiz:** Coordenei o arranque da Sprint 3 e a organização modular do repositório, actualizei o quadro `caderneta` (iteração `Sprint 3`, mantendo `WIP = 3`), consolidei a entrada única React (`frontend/index.html`) removendo os ficheiros estáticos legados, actualizei o `README.md` e concluí o módulo **[RF04] Gestão de Alunos** (API REST em `backend/` e ecrã responsivo `AlunosPage.tsx`), já avaliado por colega, integrado na `main` e movido para **`Done`** no quadro Kanban.
  * **O que vou fazer:** Apoiar a revisão dos Pull Requests em aberto (navegação da Margareth e modelos/base de dados do Azael) e iniciar o desenvolvimento do **[RF10] Histórico Individual do Aluno** assim que as tabelas de ocorrências e medidas forem integradas na `main`.
  * **Impedimentos:** Sem impedimentos no `RF04` (concluído); o `RF10` aguarda apenas a entrada das novas tabelas de ocorrências e medidas na `main`.

* **Margareth De Carvalho (Developer):**
  * **O que fiz:** Desenvolvi e submeti via Pull Request a estrutura da **navegação partilhada em React** adaptada aos três perfis de utilizador (`ADMIN`, `COORDENADOR`, `DIRECCAO`), aplicando os critérios de usabilidade e acessibilidade (WCAG 2.2).
  * **O que vou fazer:** Concluir a revisão e integração do Pull Request da navegação na `main` e iniciar a implementação do módulo **[RF05–RF07] Registo de Ocorrências com Múltiplos Alunos e Testemunhas** logo após a actualização da base de dados.
  * **Impedimentos:** Aguardar a revisão do Pull Request da navegação e a integração das tabelas de ocorrências na `main` para avançar com o `RF05–RF07`.

* **Azael Emídio (Developer):**
  * **O que fiz:** Trabalhei na elaboração e actualização do **modelo conceptual** da base de dados (`docs/cadernata_digital(modeloConceitual)`) e na preparação do **modelo físico** (`database/schema.sql` e `database/seed.sql`) para incorporar as entidades de ocorrências, alunos envolvidos, testemunhas e medidas (`ocorrencia`, `ocorrencia_aluno`, `ocorrencia_testemunha` e `medida`).
  * **O que vou fazer:** Finalizar o diagrama conceptual e os scripts SQL (`schema.sql` e `seed.sql`), submetê-los via Pull Request para revisão e iniciar o desenvolvimento do **[RF03] Gestão de Estrutura Escolar e Turmas**.
  * **Impedimentos:** Em execução (a concluir o modelo conceptual e os scripts SQL).

* **Feidao Décimo (Product Owner / Developer):**
  * **O que fiz:** Trabalhei na elaboração do **modelo lógico relacional** (`docs/Caderneta_digita(modeloLogico)`) alinhado com as tabelas de ocorrências, testemunhas e medidas e validei os critérios de aceitação das *issues* da sprint no quadro `caderneta`.
  * **O que vou fazer:** Concluir o diagrama lógico actualizado após o fecho do modelo conceptual, rever o Pull Request de navegação da Margareth e iniciar a implementação do **[RF08–RF09] Aplicação e Acompanhamento de Medidas**.
  * **Impedimentos:** Aguardar a conclusão do modelo conceptual para fechar o mapeamento lógico sem divergências de chaves estrangeiras ou atributos.
 
    ### 03/12/2026 (Semana 5 — Dia 2)

* **Elidio Arsénio:**
  * **O que fiz:** Concluí o módulo **[RF10] Histórico Cronológico Individual do Aluno** (endpoint `GET /api/alunos/:id/historico`, `alunosApi.ts`, `HistoricoAlunoPage.tsx`, ligação em `AlunosPage.tsx` e `App.tsx`), corrigi o mapeamento de sessão/utilizador (`authUser`) no controlador, validei o esquema/dados na base de dados após resolver o erro `42P01` (`relation "ocorrencia_aluno" does not exist`), executei os testes e obtive aprovação — somando-se a **RF08 e RF09**, já enviados ontem.
  * **O que vou fazer:** Acompanhar o encerramento das entregas/testes da restante equipa e apoiar no fecho da sprint.
  * **Impedimentos:** Nenhum da minha parte (trabalho concluído, testado e aprovado).

* **Azael Emídio:**
  * **O que fiz:** Trabalhei na modelação conceptual e física da base de dados (`schema.sql` e `seed.sql`) e no desenvolvimento do módulo de estrutura escolar e turmas (`RF03`), seguindo com a entrega em fase de testes.
  * **O que vou fazer:** Concluir os testes/validações pendentes da minha parte e apoiar na revisão final do fecho.
  * **Impedimentos:** Nenhum impedimento reportado na fase de testes.

* **Feidao Décimo:**
  * **O que fiz:** Trabalhei na modelação lógica relacional e nas funcionalidades/validações associadas às medidas e requisitos da sprint, seguindo com o trabalho em fase de testes.
  * **O que vou fazer:** Concluir os testes/validações pendentes da minha parte e apoiar no encerramento da sprint.
  * **Impedimentos:** Nenhum impedimento reportado na fase de testes.

* **Margareth De Carvalho:**
  * **O que fiz:** Trabalhei na navegação partilhada em React, usabilidade/acessibilidade (WCAG 2.2) e no módulo de ocorrências (`RF05–RF07`), seguindo com o trabalho em fase de testes.
  * **O que vou fazer:** Concluir os testes/validações pendentes da minha parte e apoiar no encerramento da sprint.
  * **Impedimentos:** Nenhum impedimento reportado na fase de testes.

### 04/12/2026 (Semana 6 — Dia 3)

* **Elidio Arsénio:**
  * **O que fiz:** Concluí o módulo **[RF10] Histórico Cronológico Individual do Aluno**, executei os testes e obtive aprovação — ficando a minha parte concluída (somando-se a **RF08 e RF09**, já enviados anteriormente).
  * **O que vou fazer:** Acompanhar a conclusão da fase de testes das tarefas dos restantes membros e apoiar no encerramento da sprint.
  * **Impedimentos:** Nenhum da minha parte (trabalho concluído, testado e aprovado).

* **Feidao Décimo:**
  * **O que fiz:** Enviei a minha tarefa prevista para a sprint (modelo lógico / medidas e validações associadas).
  * **O que vou fazer:** Acompanhar a revisão/integração da entrega enviada e apoiar os testes e o fecho da sprint.
  * **Impedimentos:** Nenhum impedimento bloqueante após o envio da tarefa.

* **Azael Emídio:**
  * **O que fiz:** Trabalhei na modelação conceptual e física da base de dados (`schema.sql` e `seed.sql`) e no módulo de estrutura escolar e turmas (`RF03`), estando a entrega em fase de testes.
  * **O que vou fazer:** Concluir os testes pendentes da minha parte e apoiar na validação final da sprint.
  * **Impedimentos:** Nenhum impedimento reportado na fase de testes.

* **Margareth De Carvalho:**
  * **O que fiz:** Trabalhei na navegação partilhada em React, acessibilidade/usabilidade e no registo de ocorrências (`RF05–RF07`), estando a entrega em fase de testes.
  * **O que vou fazer:** Concluir os testes pendentes da minha parte e apoiar no encerramento da sprint.
  * **Impedimentos:** Nenhum impedimento reportado na fase de testes.

### 05/12/2026 (Semana 6 — Dia 4 / Último Dia da Sprint 3)

* **Elidio Arsénio:**
  * **O que fiz:** Concluí o módulo **[RF10] Histórico Cronológico Individual do Aluno**, executei os testes e obtive aprovação — ficando a minha parte concluída, testada e aprovada (somando-se a **RF08 e RF09**), em alinhamento com o fecho completo da sprint.
  * **O que vou fazer:** Encerrar os registos finais da Sprint 3 (revisão, retrospectiva, medidas de fluxo e etiqueta `sprint-3`) e apoiar na transição para a próxima sprint.
  * **Impedimentos:** Nenhum (trabalho concluído, testado e aprovado; sprint encerrada com tudo feito).

* **Feidao Décimo:**
  * **O que fiz:** Concluí e enviei a minha entrega prevista para a sprint (modelo lógico / medidas e validações associadas), com a fase de testes concluída.
  * **O que vou fazer:** Participar no encerramento formal da Sprint 3 e na validação final do incremento.
  * **Impedimentos:** Nenhum (entrega concluída e testada).

* **Azael Emídio:**
  * **O que fiz:** Concluí o trabalho da base de dados (`schema.sql` e `seed.sql` / modelos) e do módulo de estrutura escolar e turmas (`RF03`), com os testes concluídos.
  * **O que vou fazer:** Participar no fecho da Sprint 3 e apoiar na preparação do próximo ciclo.
  * **Impedimentos:** Nenhum (entrega concluída e testada).

* **Margareth De Carvalho:**
  * **O que fiz:** Concluí o trabalho da navegação partilhada em React, acessibilidade/usabilidade e registo de ocorrências (`RF05–RF07`), com os testes concluídos.
  * **O que vou fazer:** Participar no encerramento da Sprint 3 e apoiar na organização do próximo ciclo.
  * **Impedimentos:** Nenhum (entrega concluída e testa
  * da).
