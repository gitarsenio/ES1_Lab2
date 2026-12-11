# Documento de Requisitos — Caderneta Digital do Coordenador de Turno

**Projecto:** Caderneta Digital do Coordenador de Turno (Lab #02 — Engenharia de Software I)  
**Instituição:** Instituto Superior Politécnico de Tecnologias e Ciências (ISPTEC)  
**Turma:** M3 · **Grupo:** 3  
**Docente:** Judson Paiva  
**Responsável (Product Owner):** Feidao Décimo (`@Feidao10`)  
**Última actualização:** 11/12/2026 (Alinhamento final da Sprint 5 com o sistema construído)

---

## 1. Actores e Perfis de Utilizador

Com base na análise dos pedidos do coordenador de turno, nos três cenários de utilização do enunciado (Lab #02) e na metodologia do Lab #03, identificaram-se os seguintes **actores** (todos do tipo **Humano**) e perfis de acesso:

| Actor / Perfil | Tipo | Autenticação / Papel no Sistema | O que faz no Sistema |
| :--- | :---: | :--- | :--- |
| **Coordenador de Turno** | Humano *(Actor principal)* | Perfil `COORDENADOR` (com conta) | Gere turmas e alunos do seu turno atribuído; regista ocorrências associando vários alunos e testemunhas; aplica e acompanha o cumprimento de medidas; consulta o histórico individual do aluno e os indicadores do seu turno. |
| **Administrador** | Humano | Perfil `ADMIN` (com conta) | Possui acesso global a todos os turnos para gerir turmas, alunos, ocorrências, medidas e consultar o histórico individual. *(A gestão de contas via interface ficou fora do produto mínimo; as contas são geridas na base de dados).* |
| **Direcção Escolar** | Humano | Perfil `DIRECCAO` (com conta) | Consulta em modo exclusivo de leitura os indicadores do painel, turmas, alunos, ocorrências, medidas e histórico individual de todos os turnos, sem permissão para criar, editar ou eliminar registos. |
| **Professor / Funcionário** | Humano *(Interveniente registado)* | Sem conta no produto mínimo | Participa nos cenários como testemunha ou interveniente de uma ocorrência. Os seus dados básicos fictícios são registados pelo Coordenador no formulário da ocorrência. |
| **Encarregado de Educação** | Humano *(Interveniente externo)* | Sem conta no sistema | Associado aos alunos no domínio escolar; os módulos específicos de cadastro de encarregados e agendamento de reuniões ficaram priorizados fora do produto mínimo. |

*(Nota: O diagrama de casos de uso correspondente aos actores e objectivos do produto mínimo encontra-se em [`docs/CASO_USOCADERNETA.drawio.png`](./CASO_USOCADERNETA.drawio.png)).*

---

## 2. Requisitos Funcionais (RF)

Em conformidade com as regras metodológicas do **Lab #03**, cada requisito funcional descreve uma acção realizada no sistema segundo a forma padronizada *«O sistema deve permitir que `<quem>` `<faça o quê>`.»*, indicando a origem no enunciado, a prioridade e o **estado real de implementação** na entrega final:

| ID | Requisito Funcional | Origem no Enunciado (Lab #02) | Prioridade | Estado Real no Sistema |
| :--- | :--- | :--- | :---: | :--- |
| **RF01** | O sistema deve permitir que o utilizador (Administrador, Coordenador de Turno ou Direcção Escolar) inicie e termine sessão com e-mail e palavra-passe, restringindo o acesso às funcionalidades consoante o seu perfil. | *«autenticação por palavra-passe, com acesso por perfil»* (Módulo 1 do MVP) | **Produto Mínimo** | **Concluído** (Sessão via cookie `HttpOnly` e RBAC validado nas rotas Express e na SPA React). |
| **RF02** | O sistema deve permitir que o Administrador crie, edite, active/desactive contas de utilizadores e atribua perfis de acesso pela interface. | *«Gerir utilizadores e permissões»* (Pedido 1) | Alta | **Fora do Produto Mínimo** (Contas fictícias criadas via `database/seed.sql` com hash `bcrypt`). |
| **RF03** | O sistema deve permitir que o Coordenador de Turno e o Administrador criem, editem, consultem e removam turmas associadas a turnos, cursos, classes e ano lectivo. | *«Gerir turnos, cursos, classes e turmas»* / *«gestão de turmas e alunos»* (Módulo 2 do MVP) | **Produto Mínimo** | **Concluído** (CRUD completo de turmas; turnos, cursos e classes carregados na base de dados). |
| **RF04** | O sistema deve permitir que o Coordenador de Turno e o Administrador registem, editem, pesquisem, removam e consultem alunos associados a uma turma, incluindo até cinco contactos telefónicos. | *«Registar e consultar alunos»* / *«gestão de turmas e alunos»* (Módulo 2 do MVP) | **Produto Mínimo** | **Concluído** (CRUD transaccional com tabela normalizada `telefone_aluno` e filtros). |
| **RF05** | O sistema deve permitir que o Coordenador de Turno e o Administrador registem ocorrências escolares com data, hora, local, tipo, gravidade e descrição detalhada dos acontecimentos. | *«Registar ocorrências escolares»* e *«Descrever detalhadamente os acontecimentos»* (Módulo 3 do MVP) | **Produto Mínimo** | **Concluído** (Formulário e API transaccional ligados à tabela `ocorrencia`). |
| **RF06** | O sistema deve permitir que o Coordenador de Turno e o Administrador associem um ou vários alunos (inclusive de turmas diferentes) à mesma ocorrência. | *«Associar vários alunos a uma ocorrência»* / Cenário 1 (Módulo 3 do MVP) | **Produto Mínimo** | **Concluído** (Relação `N:N` implementada via tabela associativa `ocorrencia_aluno`). |
| **RF07** | O sistema deve permitir que o Coordenador de Turno e o Administrador registem testemunhas e intervenientes (professores, funcionários ou outros) numa ocorrência, sem exigir conta na aplicação. | *«Registar testemunhas e intervenientes»* / Cenário 1 (Módulo 3 do MVP) | **Produto Mínimo** | **Concluído** (Registo múltiplo integrado na ocorrência via tabela `ocorrencia_testemunha`). |
| **RF08** | O sistema deve permitir que o Coordenador de Turno e o Administrador apliquem medidas disciplinares ou pedagógicas individualmente a cada aluno envolvido numa ocorrência, definindo designação, descrição, data de aplicação e prazo. | *«Registar medidas e decisões»* / Cenário 2 (Módulo 4 do MVP) | **Produto Mínimo** | **Concluído** (Ligado a `ocorrencia_aluno` na tabela `medida`, com validação de prazo). |
| **RF09** | O sistema deve permitir que o Coordenador de Turno e o Administrador actualizem o estado de cumprimento das medidas (`PENDENTE`, `EM_CURSO`, `CUMPRIDA`, `INCUMPRIDA`) e registem observações de acompanhamento. | *«Acompanhar o cumprimento das medidas»* / Cenário 2 (Módulo 4 do MVP) | **Produto Mínimo** | **Concluído** (Actualização de estado, observações, contadores de resumo e `data_actualizacao`). |
| **RF10** | O sistema deve permitir que o Coordenador de Turno, o Administrador e a Direcção Escolar consultem o histórico individual cronológico de um aluno, exibindo os seus dados, ocorrências envolvidas, testemunhas e medidas aplicadas. | *«Consultar o histórico individual dos alunos»* (Módulo 5 do MVP) | **Produto Mínimo** | **Concluído** (Endpoint `GET /api/alunos/:id/historico` e ecrã `HistoricoAlunoPage.tsx`). |
| **RF11** | O sistema deve permitir que o Coordenador de Turno registe encarregados de educação e os associe aos respectivos alunos. | *«Registar e associar encarregados de educação»* (Pedido 4) | Média | **Fora do Produto Mínimo** (Priorizado para evolução futura após entrega do MVP). |
| **RF12** | O sistema deve permitir que o Coordenador de Turno registe contactos realizados com encarregados de educação (data, meio, assunto e resultado). | *«Registar contactos com encarregados»* / Cenário 2 (Pedido 11) | Média | **Fora do Produto Mínimo** (Priorizado para evolução futura após entrega do MVP). |
| **RF13** | O sistema deve permitir que o Coordenador de Turno agende reuniões de acompanhamento com participantes, data, hora e resumo. | *«Agendar reuniões»* (Pedido 12) | Média | **Fora do Produto Mínimo** (Priorizado para evolução futura após entrega do MVP). |
| **RF14** | O sistema deve permitir que os perfis autenticados consultem indicadores resumidos de turmas, alunos, ocorrências e estado das medidas no painel inicial. | *«Gerar relatórios e indicadores»* / Cenário 3 (Pedido 15) | Média | **Parcial** (Indicadores consolidados no Painel; exportação documental ficou fora do MVP). |
| **RF15** | O sistema deve exibir alertas no painel inicial para medidas vencidas ou com prazo a vencer nos próximos 7 dias. | *«Enviar notificações e lembretes»* (Pedido 13) | Baixa | **Parcial** (Lembretes visuais de prazos de medidas em 7 dias no Painel; sem lembretes de reuniões). |
| **RF16** | O sistema deve permitir que os utilizadores pesquisem e filtrem listagens de alunos, ocorrências e medidas por nome, turma, gravidade ou estado de cumprimento. | Proposto pelo grupo para agilizar os Cenários 2 e 3 | Alta | **Parcial** (Pesquisa textual e filtros rápidos implementados nas páginas de Alunos, Ocorrências e Medidas). |

---

## 3. Requisitos Não Funcionais (RNF)

Classificados segundo as **três famílias definidas no Lab #03** (*De produto*, *Organizacional* e *Externo*) e formulados com critérios objectivos e verificáveis na arquitectura construída:

| ID | Requisito Não Funcional | Família (Lab #03) | Critério de Verificação / Implementação Actual |
| :--- | :--- | :---: | :--- |
| **RNF01** | Todos os campos de formulários devem apresentar rótulos (`<label>`) explícitos, mensagens de erro construtivas (`role="alert"`) em português e retorno visual imediato (`role="status"`) após cada operação. | **De produto** *(Usabilidade)* | Verificado nos formulários de Login, Turmas, Alunos, Ocorrências e Medidas segundo as 10 Heurísticas de Nielsen. |
| **RNF02** | A interface deve manter contraste mínimo de 4,5:1 entre texto e fundo (em Tema Claro e Tema Escuro), textos alternativos (`aria-label`) nos ícones interactivos e navegação integral por teclado (`Tab`, `Enter`, `Escape`) com foco visível. | **De produto** *(Acessibilidade)* | Implementado e validado segundo as directrizes **W3C WCAG 2.2** (Critérios 1.1.1, 1.4.3, 2.1.1 e 2.4.7). |
| **RNF03** | A aplicação web deve adaptar-se sem rolagem horizontal nem perda de funcionalidade a ecrãs de computador (`1280px`) e de telemóvel (`375px`). | **De produto** *(Portabilidade)* | Implementado via **React 19 + TypeScript + Vite + Tailwind CSS** com conversão de tabelas em cartões móveis. |
| **RNF04** | As palavras-passe dos utilizadores devem ser armazenadas exclusivamente sob forma cifrada (`bcrypt`) no PostgreSQL, e a sessão deve ser autenticada por cookie `HttpOnly` com validação de perfil (RBAC) em todas as rotas `/api/*`. | **De produto** *(Segurança)* | Implementado na API **Node.js 22 + Express 5 + TypeScript** (`auth.middleware.ts`), bloqueando acessos indevidos com HTTP `401` e `403`. |
| **RNF05** | A aplicação completa deve executar localmente a partir do repositório GitHub sobre **Node.js 22+**, **React 19**, **Express 5** e **PostgreSQL 14+**, seguindo as instruções do `README.md`. | **Organizacional** *(Ambiente e Tecnologias)* | Validado em ambiente local através dos scripts `database/create_database.sql`, `schema.sql`, `seed.sql` e comandos `npm run dev` / `npm test`. |
| **RNF06** | Todos os dados pessoais de utilizadores, alunos, contactos e testemunhas utilizados nos testes, ficheiros `seed.sql` e demonstrações devem ser estritamente fictícios. | **Externo** *(Legal — Lei n.º 22/11)* | Cumprimento da **Lei n.º 22/11, de 17 de Junho** (Lei da Protecção de Dados Pessoais de Angola), auditado em `database/seed.sql`. |

---

## 4. Regras de Negócio (RN)

Em conformidade com a distinção metodológica do **Lab #03** (que separa regras do domínio escolar dos requisitos não funcionais), o sistema impõe as seguintes regras de negócio:

| ID | Regra de Negócio | Como o Sistema Garante |
| :--- | :--- | :--- |
| **RN01** | **Isolamento por turno do Coordenador:** Um Coordenador de Turno só pode visualizar, criar, editar ou remover turmas, alunos, ocorrências e medidas pertencentes ao seu turno atribuído. | Filtro automático por `id_turno` nas consultas SQL e verificação no servidor antes de qualquer escrita (devolvendo HTTP `403` caso contrário). |
| **RN02** | **Modo exclusivo de leitura da Direcção:** O perfil Direcção Escolar pode consultar registos de todos os turnos, mas não pode criar, alterar nem eliminar qualquer dado. | Ocultação de botões de escrita na interface React e bloqueio nas rotas Express via `requireRole('ADMIN', 'COORDENADOR')` (HTTP `403`). |
| **RN03** | **Integridade da turma:** Uma turma não pode ser eliminada enquanto existirem alunos matriculados nela. | Restrição `ON DELETE RESTRICT` na chave estrangeira `fk_aluno_turma` no PostgreSQL e tratamento de conflito na API (HTTP `409`). |
| **RN04** | **Limite de contactos telefónicos por aluno:** Cada aluno pode ter entre 0 e 5 números de telefone registados, sem duplicação do mesmo número para o mesmo aluno. | Validação na API (`rawPhones.length <= 5`) e restrição `UNIQUE (id_aluno, numero_telefone)` na tabela `telefone_aluno`. |
| **RN05** | **Coerência temporal de ocorrências e medidas:** A data de nascimento do aluno e a data da ocorrência não podem ser futuras; o prazo de cumprimento de uma medida não pode ser anterior à sua data de aplicação (`prazo >= data_aplicacao`). | Validação dupla no controlador Express (`parseInput`) e restrições `CHECK` no esquema PostgreSQL (`ck_aluno_data_nascimento`, `ck_ocorrencia_data`, `ck_medida_prazo`). |
| **RN06** | **Vinculação obrigatória da medida:** Uma medida só pode ser aplicada a um aluno que esteja efectivamente registado como envolvido numa ocorrência existente. | Chave estrangeira obrigatória `id_ocorrencia_aluno` na tabela `medida` e validação prévia da existência do vínculo no servidor. |

---

## 5. Priorização, Propostas e Rejeições do Backlog

### 5.1 Justificação da Ordem de Desenvolvimento (Sprints 1 a 5)
1. **Fundação e Segurança (`RF01` e Esquema Base — Sprints 1 e 2):** Definição de requisitos, modelação incremental da base de dados e implementação da autenticação com cookie `HttpOnly` e RBAC, garantindo controlo de acesso antes de expor dados escolares.
2. **Estrutura Escolar e Alunos (`RF03` e `RF04` — Sprints 2 e 3):** Cadastro de turmas e alunos com contactos telefónicos, pré-requisito estrutural para associar estudantes a ocorrências.
3. **Núcleo Disciplinar (`RF05`–`RF07` e `RF08`–`RF09` — Sprint 3):** Registo de ocorrências com múltiplos alunos (`N:N`) e testemunhas, seguido da aplicação e acompanhamento de medidas, respondendo directamente aos Cenários 1 e 2 do enunciado.
4. **Histórico Cronológico e Painel (`RF10`, `RF14`–`RF16` — Sprints 3 e 4):** Consolidação da linha temporal do aluno (fechando os 5 módulos do Produto Mínimo Obrigatório), indicadores no painel e lembretes de prazos.
5. **Validação Ponta-a-Ponta, UX/WCAG 2.2 e Fecho Documental (Sprint 5):** Execução de testes integrados, auditoria de acessibilidade e alinhamento final da documentação e relatório.

### 5.2 Funcionalidade Acrescentada pelo Grupo
* **Filtros rápidos e lembretes de medidas a vencer (`RF15` e `RF16`):** Adicionados para tornar operacional o acompanhamento semanal do Coordenador (Cenário 2), destacando automaticamente medidas vencidas ou a vencer nos próximos 7 dias.

### 5.3 Funcionalidade Rejeitada / Adaptada
* **Envio automático de notificações externas (SMS, e-mail ou WhatsApp) a encarregados de educação:** Rejeitado no âmbito deste laboratório académico por exigir gateways externos pagos e apresentar risco de disparo para contactos reais, em desacordo com a **Lei n.º 22/11** (uso exclusivo de dados fictícios). Substituído pelos alertas internos no painel (`RF15`).

---

## 6. Referências
* ANGOLA. *Lei n.º 22/11, de 17 de Junho: Lei da Protecção de Dados Pessoais*. Diário da República, I Série.
* NIELSEN, J. *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group, 1994. Disponível em: <https://nngroup.com>.
* PAIVA, J. *Engenharia de Software I — Lab #02 (Caderneta Digital) e Lab #03 (Requisitos e Casos de Uso)*. Luanda: ISPTEC, 2026/2027.
* SOMMERVILLE, I. *Software Engineering*. 10. ed. Harlow: Pearson, 2016.
* W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. W3C Recommendation, 2023. Disponível em: <https://w3.org>.
