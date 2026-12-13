# Sprint 5 (10 a 13 de Dezembro de 2026 — Semanas 9 e 10 Simuladas)

## Planeamento da Sprint 5

* **Objectivo da Sprint 5:** Alinhar integralmente a documentação técnica ao sistema construído (levantamento de requisitos, diagrama de casos de uso e ferramentas utilizadas), publicar a Caderneta Digital online com persistência em PostgreSQL e encerrar o ciclo de entregas e o relatório final.
* **Escopo acordado (Issues na iteração `Sprint 5` no quadro `caderneta`):**
  * `[Docs]` Ajuste do levantamento de requisitos (`docs/requisitos.md`) de acordo com o sistema implementado — **Feidao Décimo**
  * `[UML]` Ajuste do diagrama de casos de uso (`docs/`) de acordo com o sistema implementado — **Margareth De Carvalho**
  * `[Deploy]` Hospedagem online da aplicação (Frontend + API + PostgreSQL) e limpeza/actualização do `README.md` — **Elidio Arsénio**
  * `[Processo]` Indicação e justificação das ferramentas utilizadas em `docs/processo.md` e documentação final — **Azael Emídio**
* **Regras de processo:** Limite `WIP = 3` em `In progress`; cada membro trabalha em ramo próprio, abre *Pull Request* com referência à *issue* (`Closes #n`) e faz pelo menos uma revisão de código (`Approve`) a um colega.

---

## Reuniões Diárias

### 10/12/2026 (Semana 9 — Dia 1)

* **Elidio Arsénio:**
  * **O que fiz:** Concluí o fecho formal da Sprint 4 (tags `sprint-3` e `sprint-4` no GitHub) e organizei o planeamento da Sprint 5 em `sprints/sprint-5.md`.
  * **O que vou fazer:** Preparar o ambiente de hospedagem online da aplicação (Frontend + Backend + PostgreSQL), limpar as duplicações do `README.md` e rever *Pull Requests* da equipa.
  * **Impedimentos:** Nenhum.

* **Feidao Décimo:**
  * **O que fiz:** Actualizei o `docs/processo.md` e o `README.md` no fecho da transição da Sprint 4 e participei no planeamento da Sprint 5.
  * **O que vou fazer:** Rever e ajustar o levantamento de requisitos (`docs/requisitos.md`) para reflectir fielmente os módulos implementados no sistema e rever *Pull Requests*.
  * **Impedimentos:** Nenhum.

* **Margareth De Carvalho:**
  * **O que fiz:** Participei no alinhamento do planeamento da Sprint 5 e na revisão dos casos de uso existentes face à aplicação final.
  * **O que vou fazer:** Ajustar o diagrama de casos de uso em `docs/` de acordo com os perfis e funcionalidades reais do sistema e rever *Pull Requests* da equipa.
  * **Impedimentos:** Nenhum.

* **Azael Emídio:**
  * **O que fiz:** Participei no planeamento da Sprint 5 e no levantamento das ferramentas efectivamente utilizadas ao longo do projecto.
  * **O que vou fazer:** Actualizar e justificar a secção «Ferramentas» em `docs/processo.md`, apoiar a configuração da base de dados PostgreSQL na hospedagem e rever *Pull Requests*.
  * **Impedimentos:** Nenhum.

---

## Revisão da Sprint 5 (13/12/2026)
*(A preencher no fecho da sprint com evidências da aplicação publicada online, documentação alinhada e demonstração ao coordenador de turno.)*

---

## Retrospectiva da Sprint 5 (13/12/2026)
*(A preencher no fecho da sprint, incluindo contribuições, revisões de código de cada membro e actualização final de «Desafio a vigiar» em `docs/processo.md`.)*

---

## Medidas de Fluxo — Sprint 5

| Medida de Fluxo | Valor | Observação |
| :--- | :--- | :--- |
| **Trabalho em curso máximo (WIP)** | *(preencher em 13/12)* | Limite definido: WIP = 3 em `In progress` |
| **Débito (*Throughput*)** | *(preencher em 13/12)* | Total de *issues* concluídas na Sprint 5 |
| **Idade do item mais antigo em curso** | *(preencher em 13/12)* | Tempo do item mais antigo em curso no fecho |
| **Tempo de ciclo (*Cycle Time*)** | *(preencher em 13/12)* | Tempo de ciclo de 3 *issues* concluídas |

**Interpretação:** *(A preencher no fecho da sprint.)*

### 11/12/2026 (Semana 9 — Dia 2)

> **Estado do quadro `caderneta`:** `Backlog: 0` | `Ready: 0` | `In progress: 1/3` | `In review: 2/5` | `Done: 3` *(redistribuição aplicada: Elidio assumiu UML e Processo; Margareth e Azael assumiram o Deploy em par).*

* **Elidio Arsénio:**
  * **O que fiz:** Concluí e integrei na `main` o diagrama de casos de uso actualizado (`[UML]`, PR #54) e a actualização/justificação das ferramentas em `docs/processo.md` (`[Processo]`, #53), movendo ambos os cartões para **Done**. Limpei ainda todos os marcadores de conflito de *merge* em 20 ficheiros de `backend/` e `frontend/` na branch `fix/eliminar-conflitos`, restaurei o tipo `SchoolClass` e o método `alunosApi.classes()`, e validei a compilação (`npm run build`) sem erros.
  * **O que vou fazer:** Concluir a aprovação e o *merge* do PR `fix/eliminar-conflitos` na `main`, fechar a revisão dos dois cartões em **In review** (`[UI/UX]` e testes de usabilidade) e apoiar a equipa na validação da publicação online (Render + Neon).
  * **Impedimentos:** Foram encontrados marcadores de conflito de *merge* gravados na `main` em `backend/` e `frontend/` (já resolvidos na branch `fix/eliminar-conflitos`, a aguardar revisão e *merge*).

* **Feidao Décimo:**
  * **O que fiz:** Concluí e integrei o ajuste do levantamento de requisitos ao sistema implementado (`[Docs]`, movido para **Done**) e mantive em revisão os cartões `[Sprint 4 - 4/4] Testes de usabilidade, acessibilidade e responsividade (UX/UI)` e `[UI/UX] Melhoria da interface visual e experiência de utilização`.
  * **O que vou fazer:** Rever e aprovar o PR `fix/eliminar-conflitos`, concluir o fecho dos dois cartões em **In review** e validar os fluxos de interface após a limpeza dos conflitos.
  * **Impedimentos:** A aguardar revisão final e integração dos cartões que se encontram em **In review**.

* **Margareth De Carvalho:**
  * **O que fiz:** Assumi em par com o Azael a tarefa `[Deploy] Hospedar a Caderneta Digital online e actualizar o README.md` (em **In progress**), alinhei a estratégia de hospedagem gratuita (Render + Neon) e acompanhei a revisão de `[UI/UX]`.
  * **O que vou fazer:** Configurar o serviço web no Render (servindo `backend` e `frontend/dist`), testar o login dos três perfis fictícios em computador e telemóvel, actualizar o `README.md` com o URL público e rever *Pull Requests* pendentes.
  * **Impedimentos:** Dependência do *merge* da branch `fix/eliminar-conflitos` na `main` para o *build* da hospedagem executar sem erros.

* **Azael Emídio:**
  * **O que fiz:** Iniciei em par com a Margareth a tarefa `[Deploy] Hospedar a Caderneta Digital online e actualizar o README.md` (em **In progress**) e acompanhei a revisão da tarefa `[UI/UX]`.
  * **O que vou fazer:** Configurar a base de dados PostgreSQL no Neon com `database/schema.sql` e `database/seed.sql`, validar a ligação SSL/variáveis de ambiente no servidor online e rever o PR `fix/eliminar-conflitos`.
  * **Impedimentos:** Dependência do *merge* da branch `fix/eliminar-conflitos` na `main` para publicar a versão estável.


    ### 12/12/2026 (Semana 10 — Dia 3)

> **Foco do dia:** Configuração e validação da hospedagem online da Caderneta Digital (`[Deploy]`, em **In progress**) e preparação do fecho da Sprint 5 para amanhã (13/12).

* **Elidio Arsénio:**
  * **O que fiz:** Concluí a eliminação dos conflitos de *merge* na `main` (deixando o *backend* e o *frontend* a compilar sem erros) para desbloquear a publicação online e apoiei a equipa no alinhamento dos passos da hospedagem.
  * **O que vou fazer:** Acompanhar a publicação online com a Margareth e o Azael, validar o funcionamento dos módulos no ambiente publicado e preparar os registos de fecho da Sprint 5 e do relatório final.
  * **Impedimentos:** Nenhum.

* **Margareth De Carvalho:**
  * **O que fiz:** Avancei em par com o Azael na tarefa `[Deploy] Hospedar a Caderneta Digital online e actualizar o README.md`, tratando da configuração do servidor de produção e da publicação da aplicação.
  * **O que vou fazer:** Concluir a publicação online, testar a autenticação e a persistência dos dados com os três perfis fictícios (`ADMIN`, `COORDENADOR`, `DIRECCAO`) em computador e telemóvel, registar o URL público no `README.md` e abrir o *Pull Request* para revisão.
  * **Impedimentos:** Em curso ajustes finais de configuração do ambiente de produção (variáveis de ambiente e sessão em HTTPS).

* **Azael Emídio:**
  * **O que fiz:** Trabalhei em par com a Margareth na tarefa `[Deploy]`, tratando da criação e povoamento da base de dados online com a estrutura e os dados fictícios do projecto, bem como da ligação segura entre a API e a base de dados.
  * **O que vou fazer:** Confirmar o estado operacional do servidor online (`/api/health`), validar a persistência dos registos após actualização da página e concluir a actualização do `README.md` via *Pull Request*.
  * **Impedimentos:** A validar a ligação final entre a aplicação publicada e a base de dados remota.

* **Feidao Décimo:**
  * **O que fiz:** Acompanhei o progresso da hospedagem online, revistei a coerência entre `docs/requisitos.md` e o sistema final e mantive o acompanhamento dos cartões de UX/UI em **In review**.
  * **O que vou fazer:** Rever e aprovar os *Pull Requests* pendentes (incluindo o de `[Deploy]` e `README.md`), fechar os cartões em **In review** no quadro `caderneta` e validar a demonstração para a Revisão da Sprint de amanhã.
  * **Impedimentos:** Ne
  * nhum.

### 13/12/2026 (Semana 10 — Fecho da Sprint 5 e Entrega Final)

* **Feidao Décimo (Product Owner / Developer):**
  * **O que fiz:** Concluí o alinhamento final de `docs/requisitos.md` (separando RF, RNF por família e Regras de Negócio conforme o Lab #03), publiquei a aplicação completa online na **Vercel** (`https://vercel.app`) ligada à base de dados **PostgreSQL gerida no Neon**, executei os testes de persistência em produção (login, criação e consulta de registos) e actualizei o `README.md`, `docs/processo.md` e o fecho da Sprint 5.
  * **O que vou fazer:** Coordenar a revisão final do Relatório em PDF (`ES1_M3_LAB02_G03.pdf`) com toda a equipa e submetê-lo ao docente antes das 23h59.
  * **Impedimentos:** Erro inicial `ERR_REQUIRE_ESM` na função *serverless* da Vercel (resolvido com importação dinâmica em `api/index.ts`).

* **Elidio Arsénio (Scrum Master / Developer):**
  * **O que fiz:** Revisei os Pull Requests finais de documentação e publicação, validei a integridade do histórico Git, fechei as *issues* concluídas no quadro Kanban (`caderneta`) e preparei a etiqueta **`sprint-5`**.
  * **O que vou fazer:** Publicar a tag `sprint-5` após o último *merge* na `main` e apoiar a compilação final das evidências no relatório PDF.
  * **Impedimentos:** Nenhum.

* **Azael Emídio (Developer):**
  * **O que fiz:** Validei a consistência dos esquemas SQL (`schema.sql` e `seed.sql`) com os diagramas conceptual/lógico e apoiei a verificação das evidências de base de dados para o relatório final.
  * **O que vou fazer:** Rever as secções técnicas do relatório final antes do envio.
  * **Impedimentos:** Nenhum.

* **Margareth De Carvalho (Developer):**
  * **O que fiz:** Validei os testes finais de usabilidade (Heurísticas de Nielsen), acessibilidade (WCAG 2.2) e responsividade mobile na versão publicada online e compilei as capturas de ecrã de evidência.
  * **O que vou fazer:** Rever a apresentação visual e as evidências de interface no relatório PDF.
  * **Impedimentos:** Nenhum.

---

## Revisão da Sprint 5 (13/12/2026)

* **O que foi demonstrado:**
  * **Produto Mínimo Obrigatório concluído e validado ponta-a-ponta (`RF01`, `RF03`–`RF10`)** e funcionalidades parciais de apoio (`RF14`–`RF16`), respondendo integralmente aos três cenários do enunciado (ocorrências com múltiplos alunos e testemunhas, acompanhamento de medidas com prazos e consulta global em modo de leitura pela Direcção Escolar).
  * **Validação de UX, Usabilidade e Acessibilidade (Nielsen & WCAG 2.2):** Verificados contraste em tema claro/escuro, navegação integral por teclado, mensagens de erro construtivas e responsividade sem quebra em computador (`1280px`) e telemóvel (`375px`).
  * **Coerência documental:** `docs/requisitos.md`, `docs/processo.md`, diagramas UML/ER e `README.md` alinhados com o código construído.
  * **Implantação online com persistência real:** Aplicação publicada na Vercel (`https://vercel.app`) conectada ao PostgreSQL na nuvem (Neon), com autenticação via cookie `HttpOnly` e gravação persistente comprovada.
* **Demonstração ao coordenador de turno:** Partilhado o acesso de demonstração (com contas fictícias em conformidade com a Lei n.º 22/11) para validação do fluxo completo em computador e telemóvel.
* **Retorno recebido:** O *Product Owner* (Feidao Décimo) validou formalmente o cumprimento de todos os critérios de aceitação do Produto Mínimo e da publicação online, aprovando o encerramento do projecto para entrega final.

---

## Retrospectiva da Sprint 5 (13/12/2026)

* **O que correu bem:**
  * A divisão clara de responsabilidades entre back-end, front-end, base de dados e documentação permitiu fechar todos os módulos obrigatórios sem deixar dívida técnica bloqueante.
  * A adopção de **Vercel + PostgreSQL Neon** garantiu a publicação online com persistência real de dados e validação imediata de todo o sistema.
  * O rigor nas revisões de Pull Requests e no limite `WIP = 3` manteve a estabilidade da branch `main` até ao fecho.
* **O que correu menos bem:**
  * Alguns ajustes de configuração para o ambiente *serverless* da Vercel (como o `ERR_REQUIRE_ESM` e a instalação de `devDependencies` no build) concentraram-se no último dia da sprint.
* **Lições aprendidas (Encerramento do Projecto):**
  1. Validar o ambiente de produção (deploy na nuvem) logo nas sprints intermédias evita ajustes de última hora no fecho do projecto.
  2. Manter um contrato único entre modelo lógico, `schema.sql` e tipos TypeScript reduz drasticamente erros de integração entre equipa.

---

## Contribuições e Revisões da Equipa (Sprint 5)

| Membro | Contribuição Principal | Revisão Efectuada a Colega |
| :--- | :--- | :--- |
| **Feidao Décimo** | Testes de UX/cenários do enunciado, alinhamento final de `docs/requisitos.md`, deploy online (**Vercel + Neon**) e fecho da Sprint 5 | Revisão de PRs e validação PO |
| **Elidio Arsénio** | Coordenação do fecho Kanban/Git, criação da etiqueta `sprint-5` e revisão da integração final | Revisão e aprovação de PRs da Sprint 5 |
| **Azael Emídio** | Validação da estrutura SQL na nuvem (Neon) e conferência dos artefactos de dados | Revisão de PR de documentação |
| **Margareth De Carvalho** | Validação de acessibilidade WCAG 2.2 / responsividade na versão publicada e recolha de evidências | Revisão de PR de documentação |

---

## Medidas de Fluxo — Sprint 5 (Actividade 13)

| Medida de Fluxo | Valor na Sprint 5 | Observação |
| :--- | :--- | :--- |
| **Trabalho em curso máximo (WIP)** | 3 itens em `In progress` | Limite WIP = 3 respeitado durante toda a Sprint 5 no quadro `caderneta`. |
| **Débito (*Throughput*)** | 4 *issues* concluídas | Fechadas as entregas de testes UX/E2E, alinhamento de `docs/requisitos.md`, deploy Vercel+Neon e fecho documental. |
| **Idade do item mais antigo em curso** | 0 dias | Todos os cartões da Sprint 5 foram movidos para `Done` antes do encerramento (`13/12/2026`). |
| **Tempo de ciclo (*Cycle Time*)** | Média de ~1,5 dias | Itens concluídos entre 1 e 2 dias reais após entrada em `In progress`. |

**Interpretação:** Na Sprint 5, a equipa manteve o fluxo estável (`WIP = 3`), zerou os itens em curso (`idade = 0 dias`) e reduziu o tempo de ciclo médio para cerca de 1,5 dias, fechando tanto os testes de usabilidade/acessibilidade quanto a implantação online com persistência real no Neon.
