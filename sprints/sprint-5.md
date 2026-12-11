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
