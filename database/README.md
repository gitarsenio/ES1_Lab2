# Base de dados — Caderneta Digital

A base de dados utiliza PostgreSQL 14 ou superior. Os scripts devem ser executados pela ordem abaixo.

## 1. Criar a base de dados

Com uma ligação à base administrativa `postgres`, execute `create_database.sql`. O script cria apenas a base `caderneta_digital` e deve ser executado uma única vez.

## 2. Criar as tabelas

Ligue-se à base `caderneta_digital` e execute `schema.sql`. Este script cria as tabelas `perfil`, `turno`, `curso`, `classe`, `utilizador`, `turma`, `aluno` e `telefone_aluno`, bem como as respectivas chaves e índices.

## 3. Inserir dados fictícios

Na mesma base, execute `seed.sql`. O script carrega os três perfis, os turnos Manhã e Tarde, três turmas, seis alunos e telefones de demonstração. Também cria as contas usadas nos testes.

| Perfil | E-mail | Palavra-passe |
|---|---|---|
| Administrador | `admin@escola.test` | `Admin@2026!` |
| Coordenador (Manhã) | `coordenador@escola.test` | `Coord@2026!` |
| Direcção | `direccao@escola.test` | `Direccao@2026!` |

Todos os dados pessoais do ficheiro `seed.sql` são fictícios. Os hashes das palavras-passe são gerados no PostgreSQL com `pgcrypto`.

> **Atenção:** `schema.sql` não é uma migração idempotente. Não o execute novamente sobre tabelas existentes. `seed.sql` evita inserir novamente vários dados através de verificações e restrições de unicidade, mas deve ser executado apenas depois de `schema.sql`.
