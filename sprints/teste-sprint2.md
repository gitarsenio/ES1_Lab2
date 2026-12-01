Projecto: Caderneta Digital do Coordenador de Turno  
Responsável (Product Owner): Feidao Décimo  
Data: 01/12/2026  
Âmbito testado: RF01 (Autenticação e Perfis) e Requisitos Não Funcionais aplicáveis (RNF01–RNF11)

---

## 1. Pré-condições

1. Base de dados PostgreSQL caderneta_digital criada e populada com os scripts em database/ (apenas dados fictícios).
2. Servidor backend em execução local (npm run dev em backend/).
3. Aplicação acessível em http://localhost:3000 (testada em computador e em modo telemóvel / DevTools).

---

## 2. Roteiro de Testes de Aceitação

| ID | Requisito | Passo a executar pelo PO | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :---: |
| CT01 | RNF08 | Abrir http://localhost:3000/api/health. | Resposta HTTP 200 com database.status: "connected". | [x] Passou |
| CT02 | RF01 / RNF10 | Abrir http://localhost:3000 sem sessão iniciada (janela anónima). | Redireccionamento automático para o ecrã de login; API protegida devolve 401. | [x] Passou |
| CT03 | RF01 / RNF02 | Submeter o formulário vazio, com e-mail inexistente ou palavra-passe errada. | Acesso bloqueado com mensagem de erro clara em português que explica como corrigir. | [x] Passou |
| CT04 | RF01 / RNF09 | Iniciar sessão com a conta fictícia de Administrador (admin@escola.test). | Palavra-passe validada por hash no servidor; abre a Área do Administrador com nome (Carlos Nogueira), e-mail e perfil correctos. | [x] Passou |
| CT05 | RF01 / RNF10 | Repetir o login com a conta fictícia de Coordenador de Turno e depois com Direcção Escolar. | Cada conta autentica e apresenta apenas o perfil e a área validados pelo servidor, impedindo acesso indevido a rotas de outro perfil (403). | [x] Passou |
| CT06 | RF01 / RNF03 | Clicar em Terminar sessão e depois clicar em Voltar ou recarregar a página protegida. | Sessão encerrada, retorno ao ecrã de login e bloqueio de acesso sem nova autenticação. | [x] Passou |
| CT07 | RNF01 / RNF04–06 | Percorrer o login e a área inicial usando apenas o teclado (Tab, Shift+Tab, Enter) e verificar contraste e rótulos. | Todos os campos têm <label>, o foco é visível em todos os controlos e o texto tem contraste legível. | [x] Passou |
| CT08 | RNF07 | Abrir a aplicação em ecrã de computador e em largura de telemóvel (ex.: 375 px). | Sem corte de texto nem scroll horizontal; botões e campos permanecem utilizáveis. | [x] Passou |
| CT09 | RNF11 | Inspeccionar a interface e os scripts database/seed.sql. | Nenhum dado pessoal real; apenas nomes e e-mails fictícios (@escola.test) em conformidade com a Lei n.º 22/11. | [x] Passou |

---

## 3. Decisão de Aceitação do Product Owner

- Resultado: Incremento da Sprint 2 APROVADO (todos os critérios de aceitação do RF01 e dos RNFs aplicáveis foram cumpridos).
- Observações: Os restantes requisitos funcionais do produto mínimo (RF03–RF10) transitam planeados para as Sprints 3 a 5, conforme decisão de modelação incremental registada em sprints/sprint-2.md.
