# Caderneta Digital do Coordenador de Turno

**Disciplina:** Engenharia de Software I — Laboratório #02 (ISPTEC)  
**Ano lectivo:** 2026/2027  
**Turma:** M3  
**Grupo:** 3  
**Docente:** Judson Paiva

Aplicação web académica destinada a apoiar o coordenador de turno na gestão e no acompanhamento de turmas, alunos, ocorrências escolares e medidas aplicadas.

> **Estado actual (Sprint 2):** Módulo **RF01 — Autenticação e Perfis** e respectivos **Requisitos Não Funcionais (RNF01–RNF11)** implementados, integrados com base de dados PostgreSQL e testados ponta-a-ponta. Os módulos de gestão escolar (turmas, alunos, ocorrências, medidas e histórico) serão entregues nas sprints seguintes (Sprints 3 a 5).

---

## 1. Equipa

| Membro | Responsabilidade (Scrum) |
|---|---|
| Elidio Arsénio | Scrum Master / Developer |
| Feidao Décimo | Product Owner / Developer |
| Azael Emídio | Developer |
| Margareth De Carvalho | Developer |

---

## 2. Links do projecto

- **Repositório GitHub:** <https://github.com/gitarsenio/ES1_Lab2>
- **Quadro GitHub Projects / Kanban:** <https://github.com/users/gitarsenio/projects/9>
- **Acordo de processo:** [`processo.md`](./processo.md)
- **Requisitos, casos de uso e modelos de dados:** [`docs/`](./docs/)
- **Scripts da base de dados:** [`database/`](./database/)
- **Registos das sprints:** [`sprints/sprint-1.md`](./sprints/sprint-1.md) · [`sprints/sprint-2.md`](./sprints/sprint-2.md)

---

## 3. Documentação Técnica

### 3.1. Tecnologias

| Camada | Tecnologia | Finalidade |
|---|---|---|
| Frontend | HTML5, CSS3, JavaScript | Interface responsiva e acessível (desktop e mobile) |
| Backend | Node.js, TypeScript, Express | API REST, gestão de sessão e controlo de acesso por perfil (RBAC) |
| Base de dados | PostgreSQL (`pg`) | Armazenamento relacional e persistência de perfis e utilizadores |

### 3.2. Requisitos para execução local

- **Node.js** 22 ou superior (LTS) e **npm**.
- **PostgreSQL** instalado e em execução.

### 3.3. Instalação e execução local

1. **Clonar o repositório:**
   ```bash
   git clone [https://github.com/gitarsenio/ES1_Lab2.git](https://github.com/gitarsenio/ES1_Lab2.git)
   cd ES1_Lab2
