# Sprint 5 (10 a 13 de Dezembro de 2026 — Semanas 9 e 10 Simuladas)

## Planeamento da Sprint 5

- **Objectivo da Sprint 5:** Alinhar integralmente a documentação técnica ao sistema construído (levantamento de requisitos, diagrama de casos de uso e ferramentas utilizadas), publicar a Caderneta Digital online com persistência em PostgreSQL e encerrar o ciclo de entregas e o relatório final.
- **Escopo acordado (Issues na iteração `Sprint 5` no quadro `caderneta`):**
  - `[Docs]` Ajuste do levantamento de requisitos (`docs/requisitos.md`) de acordo com o sistema implementado — **Feidao Décimo**
  - `[UML]` Ajuste do diagrama de casos de uso (`docs/`) de acordo com o sistema implementado — **Margareth De Carvalho**
  - `[Deploy]` Hospedagem online da aplicação (Frontend + API + PostgreSQL) e limpeza/actualização do `README.md` — **Elidio Arsénio**
  - `[Processo]` Indicação e justificação das ferramentas utilizadas em `docs/processo.md` e documentação final — **Azael Emídio**
- **Regras de processo:** Limite `WIP = 3` em `In progress`; cada membro trabalha em ramo próprio, abre *Pull Request* com referência à *issue* (`Closes #n`) e faz pelo menos uma revisão de código (`Approve`) a um colega.

---

## Reuniões Diárias

### 10/12/2026 (Semana 9 — Dia 1)

- **Elidio Arsénio:**
  - **O que fiz:** Concluí o fecho formal da Sprint 4 (tags `sprint-3` e `sprint-4` no GitHub) e organizei o planeamento da Sprint 5 em `sprints/sprint-5.md`.
  - **O que vou fazer:** Preparar o ambiente de hospedagem online da aplicação (Frontend + Backend + PostgreSQL), limpar as duplicações do `README.md` e rever *Pull Requests* da equipa.
  - **Impedimentos:** Nenhum.

- **Feidao Décimo:**
  - **O que fiz:** Actualizei o `docs/processo.md` e o `README.md` no fecho da transição da Sprint 4 e participei no planeamento da Sprint 5.
  - **O que vou fazer:** Rever e ajustar o levantamento de requisitos (`docs/requisitos.md`) para reflectir fielmente os módulos implementados no sistema e rever *Pull Requests*.
  - **Impedimentos:** Nenhum.

- **Margareth De Carvalho:**
  - **O que fiz:** Participei no alinhamento do planeamento da Sprint 5 e na revisão dos casos de uso existentes face à aplicação final.
  - **O que vou fazer:** Ajustar o diagrama de casos de uso em `docs/` de acordo com os perfis e funcionalidades reais do sistema e rever *Pull Requests* da equipa.
  - **Impedimentos:** Nenhum.

- **Azael Emídio:**
  - **O que fiz:** Participei no alinhamento da Sprint 5 e no levantamento das ferramentas efectivamente utilizadas ao longo do projecto.
  - **O que vou fazer:** Actualizar e justificar a secção «Ferramentas» em `docs/processo.md`, apoiar a configuração da base de dados PostgreSQL na hospedagem e rever *Pull Requests*.
  - **Impedimentos:** Nenhum.

### 11/12/2026 (Semana 9 — Dia 2)

> **Estado do quadro `caderneta`:** `Backlog: 0` | `Ready: 0` | `In progress: 1/3` | `In review: 2/5` | `Done: 3` *(redistribuição aplicada: Elidio assumiu UML e Processo; Margareth e Azael assumiram o Deploy em par).*

- **Elidio Arsénio:**
  - **O que fiz:** Concluí e integrei na `main` o diagrama de casos de uso actualizado (`[UML]`, PR #54) e a actualização/justificação das ferramentas em `docs/processo.md` (`[Processo]`, #53), movendo ambos os cartões para **Done**. Limpei ainda todos os marcadores de conflito de *merge* em 20 ficheiros de `backend/` e `frontend/` na branch `fix/eliminar-conflitos`, restaurei o tipo `SchoolClass` e o método `alunosApi.classes()`, e validei a compilação (`npm run build`) sem erros.
  - **O que vou fazer:** Concluir a aprovação e o *merge* do PR `fix/eliminar-conflitos` na `main`, fechar a revisão dos dois cartões em **In review** (`[UI/UX]` e testes de usabilidade) e apoiar a equipa na validação da publicação online (Render + Neon).
  - **Impedimentos:** Foram encontrados marcadores de conflito de *merge* gravados na `main` em `backend/` e `frontend/` (já resolvidos na branch `fix/eliminar-conflitos`, a aguardar revisão e *merge*).

- **Feidao Décimo:**
  - **O que fiz:** Concluí e integrei o ajuste do levantamento de requisitos ao sistema implementado (`[Docs]`, movido para **Done**) e mantive em revisão os cartões `[Sprint 4 - 4/4] Testes de usabilidade, acessibilidade e responsividade (UX/UI)` e `[UI/UX] Melhoria da interface visual e experiência de utilização`.
  - **O que vou fazer:** Rever e aprovar o PR `fix/eliminar-conflitos`, concluir o fecho dos dois cartões em **In review** e validar os fluxos de interface após a limpeza dos conflitos.
  - **Impedimentos:** A aguardar revisão final e integração dos cartões que se encontram em **In review**.

- **Margareth De Carvalho:**
  - **O que fiz:** Assumi em par com o Azael a tarefa `[Deploy] Hospedar a Caderneta Digital online e actualizar o README.md` (em **In progress**), alinhei a estratégia de hospedagem gratuita (Render + Neon) e acompanhei a revisão de `[UI/UX]`.
  - **O que vou fazer:** Configurar o serviço web no Render (servindo `backend` e `frontend/dist`), testar o login dos três perfis fictícios em computador e telemóvel, actualizar o `README.md` com o URL público e rever *Pull Requests* pendentes.
  - **Impedimentos:** Dependência do *merge* da branch `fix/eliminar-conflitos` na `main` para o *build* da hospedagem executar sem erros.

- **Azael Emídio:**
  - **O que fiz:** Iniciei em par com a Margareth a tarefa `[Deploy] Hospedar a Caderneta Digital online e actualizar o README.md` (em **In progress**) e acompanhei a revisão da tarefa `[UI/UX]`.
  - **O que vou fazer:** Configurar a base de dados PostgreSQL no Neon com `database/schema.sql` e `database/seed.sql`, validar a ligação SSL/variáveis de ambiente no servidor online e rever o PR `fix/eliminar-conflitos`.
  - **Impedimentos:** Dependência do *merge* da branch `fix/eliminar-conflitos` na `main` para publicar a versão estável.

### 12/12/2026 (Semana 10 — Dia 3)

> **Foco do dia:** Configuração e validação da hospedagem online da Caderneta Digital (`[Deploy]`, em **In progress**) e preparação do fecho da Sprint 5 para amanhã (13/12).

- **Elidio Arsénio:**
  - **O que fiz:** Concluí a eliminação dos conflitos de *merge* na `main` (deixando o *backend* e o *frontend* a compilar sem erros) para desbloquear a publicação online e apoiei a equipa no alinhamento dos passos da hospedagem.
  - **O que vou fazer:** Acompanhar a publicação online com a Margareth e o Azael, validar o funcionamento dos módulos no ambiente publicado e preparar os registos de fecho da Sprint 5 e do relatório final.
  - **Impedimentos:** Nenhum.

- **Margareth De Carvalho:**
  - **O que fiz:** Avancei em par com o Azael na tarefa `[Deploy] Hospedar a Caderneta Digital online e actualizar o README.md`, tratando da configuração do servidor de produção e da publicação da aplicação.
  - **O que vou fazer:** Concluir a publicação online, testar a autenticação e a persistência dos dados com os três perfis fictícios (`ADMIN`, `COORDENADOR`, `DIRECCAO`) em computador e telemóvel, registar o URL público no `README.md` e abrir o *Pull Request* para revisão.
  - **Impedimentos:** Em curso ajustes finais de configuração do ambiente de produção (variáveis de ambiente e sessão em HTTPS).

- **Azael Emídio:**
  - **O que fiz:** Trabalhei em par com a Margareth na tarefa `[Deploy]`, tratando da criação e povoamento da base de dados online com a estrutura e os dados fictícios do projecto, bem como da ligação segura entre a API e a base de dados.
  - **O que vou fazer:** Confirmar o estado operacional do servidor online (`/api/health`), validar a persistência dos registos após actualização da página e concluir a actualização do `README.md` via *Pull Request*.
  - **Impedimentos:** A validar a ligação final entre a aplicação publicada e a base de dados remota.

- **Feidao Décimo:**
  - **O que fiz:** Acompanhei o progresso da hospedagem online, revistei a coerência entre `docs/requisitos.md` e o sistema final e mantive o acompanhamento dos cartões de UX/UI em **In review**.
  - **O que vou fazer:** Rever e aprovar os *Pull Requests* pendentes (incluindo o de `[Deploy]` e `README.md`), fechar os cartões em **In review** no quadro `caderneta` e validar a demonstração para a Revisão da Sprint de amanhã.
  - **Impedimentos:** Nenhum.

### 13/12/2026 (Semana 10 — Dia 4)

> **Foco do dia:** Validação da aplicação publicada online (**Vercel + Neon**), encerramento formal da Sprint 5 (`sprints/sprint-5.md`, `docs/processo.md`, `README.md` e etiqueta `sprint-5`) e entrega do relatório final em PDF.

- **Elidio Arsénio:**
  - **O que fiz:** Validei a aplicação em produção na Vercel ligada ao PostgreSQL do Neon, consolidei o fecho formal em `sprints/sprint-5.md`, actualizei `docs/processo.md` (ferramentas de hospedagem finais e «Desafio a vigiar») e coordenei a montagem do relatório final com as evidências do Scrum, Kanban e Git.
  - **O que vou fazer:** Publicar a etiqueta `sprint-5` na `main` após integração dos últimos *Pull Requests* e submeter o relatório final em PDF antes das 23h59.
  - **Impedimentos:** Nenhum.

- **Margareth De Carvalho:**
  - **O que fiz:** Concluí em par com o Azael a publicação da Caderneta Digital na **Vercel** (`[Deploy]`), testei o acesso com os perfis fictícios em computador e telemóvel e actualizei o `README.md` com o URL público.
  - **O que vou fazer:** Apoiar a recolha das capturas finais da aplicação em produção e rever o relatório final antes do envio.
  - **Impedimentos:** Nenhum.

- **Azael Emídio:**
  - **O que fiz:** Concluí em par com a Margareth a configuração da base de dados PostgreSQL no **Neon** (`schema.sql` e `seed.sql`), confirmei a persistência dos dados na aplicação publicada na Vercel e apoiei o fecho do `README.md` e da documentação técnica.
  - **O que vou fazer:** Rever o *Pull Request* de fecho da Sprint 5 e validar os entregáveis técnicos para a entrega final e defesa.
  - **Impedimentos:** Nenhum.

- **Feidao Décimo:**
  - **O que fiz:** Concluí a revisão e fecho dos itens em **In review** no quadro `caderneta`, confirmei o alinhamento de `docs/requisitos.md` com a versão publicada e validei o produto final na perspectiva do *Product Owner*.
  - **O que vou fazer:** Aprovar o *Pull Request* de fecho da Sprint 5, registar a revisão da sprint e confirmar o envio do relatório final.
  - **Impedimentos:** Nenhum.

---

## Revisão da Sprint 5 (13/12/2026)

- **Incremento e entregáveis concluídos:**
  - **Aplicação publicada online com persistência real:** Caderneta Digital em produção na **Vercel** ligada a PostgreSQL gerido no **Neon** (`[INSERIR_URL_DA_VERCEL]`), mantendo também a execução local documentada no `README.md`.
  - **Documentação alinhada ao sistema implementado:** levantamento de requisitos revisto (`docs/requisitos.md`), diagrama de casos de uso actualizado (`docs/`, PR #54), secção de ferramentas e processo actualizada (`docs/processo.md`, #53) e `README.md` revisto com URL público, instruções locais, manual do utilizador e relatório de testes.
  - **Estabilidade do repositório:** eliminação integral de marcadores de conflito em 20 ficheiros de `backend/` e `frontend/` (`fix/eliminar-conflitos`), com compilação limpa (`npm run build`) confirmada.
- **Demonstração ao coordenador de turno:** Foi preparada e enviada a demonstração curta da aplicação em produção (capturas/vídeo em computador e telemóvel com os cinco módulos do produto mínimo e dados fictícios) no grupo de WhatsApp; na ausência de retorno imediato no fecho do prazo, o *Product Owner* (**Feidao Décimo**) representou o coordenador de turno e validou os critérios de aceitação.

---

## Retrospectiva da Sprint 5 (13/12/2026)

- **Pontos positivos:**
  - Capacidade de adaptação rápida da equipa ao redistribuir tarefas no Dia 2 (Elidio assumiu UML e Processo; Margareth e Azael assumiram o Deploy em par) e ao ajustar a hospedagem para **Vercel + Neon** para colocar o sistema online a tempo.
  - Manutenção do limite `WIP = 3` em `In progress`, evitando trabalho paralelo descontrolado durante a resolução de conflitos na `main`.
  - Todos os entregáveis críticos do enunciado (produto mínimo local + online, requisitos, UML, processo e registos) foram alinhados antes do prazo final.
- **Pontos a melhorar:**
  - Evitar commits com marcadores de conflito não resolvidos na `main` (obrigando a correr `npm run build` antes de qualquer *merge*).
  - Não deixar cartões em `In review` acumulados entre sprints (como ocorreu com os dois itens de UX/UI transitados da Sprint 4).
- **Contribuições e revisões de código na Sprint 5:**
  - **Elidio Arsénio:** Actualização do diagrama de casos de uso (`[UML]`, #54), documentação das ferramentas em `docs/processo.md` (`[Processo]`, #53), resolução dos conflitos em `backend/` e `frontend/` (`fix/eliminar-conflitos`), gestão de `sprints/sprint-5.md` e revisão de *Pull Requests*.
  - **Feidao Décimo:** Revisão e ajuste do levantamento de requisitos (`[Docs]`, `docs/requisitos.md`), validação final dos testes/UX em `In review` e revisão (`Approve`) de *Pull Requests*.
  - **Margareth De Carvalho:** Publicação da aplicação na **Vercel** em par (`[Deploy]`), testes em computador e telemóvel, actualização do `README.md` e revisão (`Approve`) de *Pull Requests*.
  - **Azael Emídio:** Configuração e povoamento da base de dados PostgreSQL no **Neon** e integração em produção em par (`[Deploy]`), validação da persistência e revisão (`Approve`) de *Pull Requests*.
- **Acção registada em `docs/processo.md` («Desafio a vigiar»):** Consolidado o balanço final da Sprint 5, destacando a obrigatoriedade de validação de *build* antes de cada *merge* e a revisão atempada de cartões em `In review`.

---

## Medidas de Fluxo — Sprint 5

| Medida de Fluxo | Valor | Observação |
| :--- | :--- | :--- |
| **Trabalho em curso máximo (WIP)** | 2 *(confirmar no quadro)* | Mantido abaixo do limite definido (`WIP = 3` em `In progress`) |
| **Débito (*Throughput*)** | 4 *(ou 6 se os 2 cartões UX/UI fecharam nesta iteração)* | `[Docs]`, `[UML]` (#54), `[Processo]` (#53) e `[Deploy]` concluídos em `Done` |
| **Idade do item mais antigo em curso** | 0 dias | Todos os itens da Sprint 5 concluídos no fecho de 13/12 |
| **Tempo de ciclo (*Cycle Time*)** | ~1 a 3 dias | `[UML]` (#54): ~1 dia; `[Processo]` (#53): ~1 dia; `[Docs]`: ~1 dia; `[Deploy]`: ~3 dias |

**Interpretação:** O limite de WIP (`WIP = 3`) foi respeitado durante toda a sprint e o fluxo de documentação fechou rapidamente nos dois primeiros dias (~1 dia de ciclo por *issue*). O maior tempo de ciclo concentrou-se no `[Deploy]` (~3 dias), inicialmente bloqueado pelos marcadores de conflito encontrados na `main` e pelos ajustes de ambiente até à publicação estável em **Vercel + Neon**. A lição principal para projectos futuros é exigir validação automática ou manual de compilação (`npm run build`) antes de aprovar qualquer *Pull Request*, impedindo bloqueios na recta final.


## Revisão da Sprint 5 (13/12/2026)

- **Incremento e entregáveis concluídos:**
  - **Aplicação publicada online com persistência real:** Caderneta Digital em produção na **Vercel** ligada a PostgreSQL gerido no **Neon** (<https://es1lab2-orpin.vercel.app>), mantendo também a execução local documentada no `README.md`.
  - **Documentação alinhada ao sistema implementado:** levantamento de requisitos revisto (`docs/requisitos.md`), diagrama de casos de uso actualizado (`docs/`, PR #54), secção de ferramentas e processo actualizada (`docs/processo.md`, #53) e `README.md` revisto com URL público, instruções locais, manual do utilizador e relatório de testes.
  - **Estabilidade do repositório:** eliminação integral de marcadores de conflito em 20 ficheiros de `backend/` e `frontend/` (`fix/eliminar-conflitos`), com compilação limpa (`npm run build`) confirmada.
- **Demonstração ao coordenador de turno:** Foi preparada e enviada a demonstração curta da aplicação em produção (capturas/vídeo em computador e telemóvel com os cinco módulos do produto mínimo e dados fictícios) no grupo de WhatsApp; na ausência de retorno imediato no fecho do prazo, o *Product Owner* (**Feidao Décimo**) representou o coordenador de turno e validou os critérios de aceitação.






