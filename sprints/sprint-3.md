# Registo da Sprint 3

**Período:** 2 de Dezembro a 5 de Dezembro de 2026 (Semanas 5 e 6 simuladas)  
**Equipa:** Elidio Arsénio (SM/Dev), Feidao Décimo (PO/Dev), Azael Emídio (Dev), Margareth De Carvalho (Dev)

---

## Planeamento da Sprint 3 (02/12/2026)

* **Objectivo da Sprint:** Concluir os módulos restantes do Produto Mínimo Obrigatório (`RF03` a `RF10`) na arquitectura React (SPA) + Express + PostgreSQL, garantindo persistência relacional, controlo de acesso por perfil (`ADMIN`, `COORDENADOR`, `DIRECCAO`) e interface responsiva e acessível (WCAG 2.2).
* **Limite de Trabalho em Curso (Kanban):** Máximo de **3 cartões** em `In progress` simultaneamente no quadro `caderneta`.
* **Issues Seleccionadas (Produto Mínimo):**
  * Base de Dados (`schema.sql` / `seed.sql` — 12 tabelas) e Modelos Conceptual/Lógico (`RF03`–`RF10`) — **Azael Emídio** & **Feidao Décimo**
  * Unificação da Interface React (SPA), Navegação por Perfil e Acessibilidade WCAG 2.2 — **Margareth De Carvalho**
  * `[RF03]` Gestão de Estrutura Escolar e Turmas — **Azael Emídio**
  * `[RF04]` Gestão de Alunos por Turma e Contactos Telefónicos — **Elidio Arsénio**
  * `[RF05–RF07]` Registo de Ocorrências com Múltiplos Alunos e Testemunhas — **Margareth De Carvalho**
  * `[RF08–RF09]` Aplicação e Acompanhamento do Estado de Medidas — **Feidao Décimo** & **Elidio Arsénio**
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
  * **O que vou fazer:** Participar no encerramento formal da Sprint 3 e apoiar na organização do próximo ciclo.
  * **Impedimentos:** Nenhum (entrega concluída e testada).

---

## Revisão da Sprint 3 (05/12/2026)

* **O que foi demonstrado:**
  * **Expansão completa da Base de Dados PostgreSQL (12 tabelas):** Modelos conceptual e lógico actualizados (`docs/`) e scripts físicos (`database/schema.sql` e `database/seed.sql`) consolidados na `main` com dados fictícios para `perfil`, `turno`, `curso`, `classe`, `utilizador`, `turma`, `aluno`, `telefone_aluno`, `ocorrencia`, `ocorrencia_aluno`, `ocorrencia_testemunha` e `medida`.
  * **Arquitectura SPA unificada (React 18 + Vite + Tailwind CSS):** Remoção dos ficheiros HTML estáticos legados, navegação partilhada por perfil (`ADMIN`, `COORDENADOR`, `DIRECCAO`) e aplicação dos critérios de responsividade e acessibilidade **WCAG 2.2** (contraste, rótulos associados, navegação por teclado e mensagens de erro claras).
  * **Módulo `RF03` — Gestão de Estrutura Escolar e Turmas:** Criação, listagem e consulta de cursos, classes, turnos e turmas associadas ao coordenador.
  * **Módulo `RF04` — Gestão de Alunos e Contactos Telefónicos:** Cadastro, edição e pesquisa de alunos por turma com múltiplos contactos telefónicos de encarregados de educação (`telefone_aluno`).
  * **Módulos `RF05`, `RF06` e `RF07` — Registo e Gestão de Ocorrências:** Registo de ocorrências disciplinares e pedagógicas com associação de múltiplos alunos envolvidos (`ocorrencia_aluno`) e registo de testemunhas (`ocorrencia_testemunha`).
  * **Módulos `RF08` e `RF09` — Aplicação e Acompanhamento de Medidas:** Associação de medidas disciplinares/educativas às ocorrências e actualização do respectivo estado de execução/acompanhamento (`medida`).
  * **Módulo `RF10` — Histórico Cronológico Individual do Aluno:** Consulta integrada de todas as ocorrências e medidas associadas a um aluno (`GET /api/alunos/:id/historico` e `HistoricoAlunoPage.tsx`), permitindo ao coordenador e à direcção acompanhar a evolução comportamental.
  * **Âmbito entregue:** Com a conclusão de `RF03` a `RF10` (somando-se ao `RF01` da Sprint 2), o **Produto Mínimo Obrigatório (MVP)** encontra-se 100% implementado, integrado e testado ponta-a-ponta.
* **Demonstração ao coordenador de turno:** Enviada demonstração funcional no grupo de WhatsApp ilustrando o fluxo completo ponta-a-ponta (gestão de turmas e alunos -> registo de ocorrência com múltiplos alunos e testemunhas -> aplicação de medida -> consulta do histórico do aluno) em computador e telemóvel.
* **Retorno recebido:** O *Product Owner* (Feidao Décimo) validou os critérios de aceitação de todos os módulos do MVP (`RF01`, `RF03`–`RF10`) e aprovou o incremento, definindo como prioridade para a **Sprint 4** a implementação dos requisitos adicionais/complementares (`RF02`, filtros/exportação ou melhorias de usabilidade e auditoria WCAG 2.2) e a preparação do Relatório Final.

---

## Retrospectiva da Sprint 3 (05/12/2026)

* **O que correu bem:**
  * A definição prévia do esquema relacional de 12 tabelas no início da sprint permitiu desenvolver e integrar em paralelo todos os módulos operacionais (`RF03` a `RF10`) e fechar o MVP completo dentro do prazo.
  * O uso disciplinado de ramos Git e revisão por Pull Requests evitou regressões na `main` e resolveu rapidamente erros pontuais de integração (como a sincronização da tabela `ocorrencia_aluno` e o mapeamento de `authUser`).
  * Todos os membros contribuíram activamente tanto na implementação técnica como nos testes e revisões de código.
* **O que correu menos bem:**
  * A dependência sequencial entre a publicação final do `schema.sql` e o arranque dos módulos de ocorrências (`RF05–RF07`) e medidas (`RF08–RF09`) concentrou várias validações e testes entre os dias 03/12 e 05/12.
  * Algumas entregas permaneceram em fase de testes durante dois dias seguidos antes do fecho formal, exigindo maior atenção à movimentação imediata dos cartões no quadro Kanban assim que os testes passam.
* **Acções de melhoria para a Sprint 4:**
  1. Manter o quadro `caderneta` actualizado diariamente no momento exacto em que cada Pull Request é aprovado e integrado na `main`.
  2. Executar *smoke tests* automatizados ou checklists rápidos de API + UI logo após cada *merge* para reduzir o tempo em coluna de validação.
  3. Reservar o último dia da Sprint 4 (09/12) para congelamento de funcionalidades e revisão documental (artefactos do repositório e estrutura do Relatório Final).
* **Actualização de «Desafio a vigiar»:** Secção actualizada no ficheiro `processo.md` com o balanço da Sprint 3.

---

## Contribuições e Revisões da Equipa (Sprint 3)

| Membro | Contribuição Principal | Revisão Efectuada a Colega |
| :--- | :--- | :--- |
| **Elidio Arsénio** | Coordenação SM, unificação SPA (`index.html`), `[RF04]` Alunos, apoio em `[RF08–RF09]`, `[RF10]` Histórico do Aluno e registos da Sprint 3 | Revisão de PRs de navegação, base de dados e módulos operacionais |
| **Feidao Décimo** | Modelo lógico relacional (`RF03`–`RF10`), `[RF08–RF09]` Medidas, validação PO dos critérios de aceitação do MVP e Revisão da Sprint | Revisão de PRs de interface e módulos da Sprint 3 |
| **Azael Emídio** | Modelo conceptual e scripts físicos (`schema.sql` e `seed.sql` — 12 tabelas) e `[RF03]` Estrutura Escolar e Turmas | Revisão de PRs de backend e integração SQL |
| **Margareth De Carvalho** | Navegação partilhada React por perfil, conformidade WCAG 2.2 e `[RF05–RF07]` Ocorrências (múltiplos alunos e testemunhas) | Revisão de PRs de frontend e testes de responsividade/acessibilidade |

---

## Medidas de Fluxo — Sprint 3 (Actividade 13)

| Medida de Fluxo | Valor na Sprint 3 | Observação |
| :--- | :--- | :--- |
| **Trabalho em curso máximo (WIP)** | 3 itens em `In progress` | Limite WIP = 3 respeitado no quadro `caderneta` durante toda a sprint. |
| **Débito (*Throughput*)** | 7 entregas / *issues* concluídas | Base de dados + SPA/WCAG + `RF03`, `RF04`, `RF05–RF07`, `RF08–RF09` e `RF10` concluídos dentro da Sprint 3. |
| **Idade do item mais antigo em curso** | 0 dias | Todas as tarefas planeadas foram concluídas e integradas até 05/12/2026. |
| **Tempo de ciclo (*Cycle Time*)** | 1 a 3 dias (média ~2,1 dias) | `RF04` fechado em 1 dia; módulos dependentes da expansão das 12 tabelas concluídos em 2 a 3 dias após o *merge* do esquema SQL. |

**Interpretação:** O débito aumentou de 3 entregas na Sprint 2 para 7 entregas na Sprint 3, mantendo o limite `WIP = 3` e reduzindo o tempo médio de ciclo para ~2,1 dias. A entrega antecipada do `RF04` no 1.º dia e do `RF10` no 2.º dia demonstrou ganho de cadência na arquitectura SPA + Express + PostgreSQL. Para a Sprint 4, o foco recairá sobre requisitos complementares (`RF02`, filtros/melhorias e auditoria final WCAG 2.2) com *merges* distribuídos logo nos primeiros dias.
