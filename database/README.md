# Base de dados — scripts originais do projecto

Os ficheiros SQL desta pasta foram mantidos conforme entregues no projecto original:

- `create_database.sql`: cria a base `caderneta_digital` (executar uma única vez).
- `schema.sql`: cria as tabelas e restrições do modelo relacional original.
- `seed.sql`: insere perfis, contas e dados fictícios de demonstração. As palavras-passe são geradas como hashes bcrypt através de `pgcrypto` (`crypt` e `gen_salt('bf', 10)`).

## Ordem de execução

Na raiz do repositório, com PostgreSQL instalado e activo:

```bash
sudo -u postgres psql -f database/create_database.sql
sudo -u postgres psql -d caderneta_digital -f database/schema.sql
sudo -u postgres psql -d caderneta_digital -f database/seed.sql
```

O primeiro comando cria a base de dados. Não o repita se `caderneta_digital` já existir. Os comandos seguintes criam as tabelas e inserem os dados iniciais.

> Esta pasta contém o esquema e dados iniciais da Sprint 2 e a actualização da Sprint 3 (Dia 1), com as tabelas `ocorrencia`, `ocorrencia_aluno`, `ocorrencia_testemunha` e `medida`, cobrindo a estrutura de dados dos RF05 a RF09. Os registos acrescentados ao `seed.sql` são fictícios e podem ser executados novamente sem duplicar os exemplos.

## Contas fictícias de demonstração

| Perfil | E-mail | Palavra-passe inicial |
|---|---|---|
| Administrador | `admin@escola.test` | `Admin@2026!` |
| Coordenador de Turno | `coordenador@escola.test` | `Coord@2026!` |
| Direcção Escolar | `direccao@escola.test` | `Direccao@2026!` |

Não são contas reais. As palavras-passe não são armazenadas em texto simples: o script `seed.sql` cria hashes bcrypt.


## Tabelas acrescentadas na Sprint 3 — Dia 1

- `ocorrencia`: dados gerais da ocorrência e utilizador que a registou.
- `ocorrencia_aluno`: associação de vários alunos a uma ocorrência, incluindo alunos de turmas diferentes.
- `ocorrencia_testemunha`: testemunhas/intervenientes associados à ocorrência, sem necessidade de conta de utilizador.
- `medida`: medida aplicada a um aluno no contexto de uma ocorrência, com prazo, estado e observações.

Os estados permitidos para uma medida são `PENDENTE`, `EM_CURSO`, `CUMPRIDA` e `INCUMPRIDA`.
