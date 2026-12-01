import type { Request, Response } from 'express';
<<<<<<< HEAD

interface DemoUser {
  email: string;
  password: string;
  name: string;
  role: 'Coordenador de Turno' | 'Director de Turma' | 'Administrador';
}

const DEMO_USERS: DemoUser[] = [
  {
    email: 'coordenador@instituicao.ao',
    password: '123456',
    name: 'Coordenador de Turno',
    role: 'Coordenador de Turno',
  },
  {
    email: 'admin@instituicao.ao',
    password: 'admin123',
    name: 'Administrador do Sistema',
    role: 'Administrador',
  },
];

/** Endpoint demonstrativo de autenticação (a ligar às tabelas PostgreSQL e hash bcrypt). */
export function login(request: Request, response: Response): void {
  const { email, password } = (request.body ?? {}) as {
    email?: string;
    password?: string;
  };

  if (!email || !password) {
    response.status(400).json({
      message: 'Preencha o e-mail e a palavra-passe.',
    });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = DEMO_USERS.find(
    (entry) => entry.email === normalizedEmail && entry.password === password,
  );

  if (!user) {
    response.status(401).json({
      message: 'Credenciais inválidas. Utilize as contas de demonstração indicadas no README.',
    });
    return;
  }

  response.status(200).json({
    message: 'Autenticação efectuada com sucesso.',
    user: {
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
=======
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { databasePool } from '../config/database.js';
import { env } from '../config/env.js';
import { roleLabels, rolePaths, isUserRole } from '../utils/auth.js';

const SESSION_COOKIE = 'caderneta_session';
const SESSION_MAX_AGE = 60 * 60 * 1000;

type LoginUser = {
  id_utilizador: number;
  nome: string;
  email: string;
  senha: string;
  estado: string;
  role: string;
  id_turno: number | null;
};

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'strict' as const,
    path: '/',
    maxAge: SESSION_MAX_AGE,
  };
}

function publicUser(user: Pick<LoginUser, 'id_utilizador' | 'nome' | 'email' | 'role' | 'id_turno'>) {
  if (!isUserRole(user.role)) {
    throw new Error('Perfil de utilizador não reconhecido.');
  }
  return {
    id: user.id_utilizador,
    name: user.nome,
    email: user.email,
    role: user.role,
    roleLabel: roleLabels[user.role],
    shiftId: user.id_turno,
    homePath: rolePaths[user.role],
  };
}

export async function login(request: Request, response: Response): Promise<void> {
  const emailValue: unknown = request.body?.email;
  const passwordValue: unknown = request.body?.password;

  if (typeof emailValue !== 'string' || typeof passwordValue !== 'string') {
    response.status(400).json({ message: 'Preencha o e-mail e a palavra-passe.' });
    return;
  }

  const email = emailValue.trim().toLowerCase();
  const password = passwordValue;
  if (!email || email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    response.status(400).json({ message: 'Introduza um endereço de e-mail válido.' });
    return;
  }
  if (!password || password.length > 128) {
    response.status(400).json({ message: 'Introduza a palavra-passe (máximo de 128 caracteres).' });
    return;
  }

  const result = await databasePool.query<LoginUser>(
    `SELECT u.id_utilizador, u.nome, u.email, u.senha, u.estado,
            p.designacao AS role, u.id_turno
       FROM utilizador u
       JOIN perfil p ON p.id_perfil = u.id_perfil
      WHERE lower(u.email) = $1
      LIMIT 1`,
    [email],
  );

  const user = result.rows[0];
  const passwordMatches = user ? await bcrypt.compare(password, user.senha) : false;
  if (!user || user.estado !== 'ACTIVO' || !isUserRole(user.role) || !passwordMatches) {
    response.status(401).json({ message: 'E-mail ou palavra-passe incorrectos, ou conta inactiva.' });
    return;
  }

  const token = jwt.sign(
    { role: user.role },
    env.jwtSecret,
    { subject: String(user.id_utilizador), issuer: 'caderneta-digital', expiresIn: env.jwtExpiresIn },
  );
  response.cookie(SESSION_COOKIE, token, cookieOptions());
  response.status(200).json({ message: 'Autenticação efectuada com sucesso.', user: publicUser(user) });
}

export function currentSession(request: Request, response: Response): void {
  if (!request.authUser) {
    response.status(401).json({ message: 'A sessão não está autenticada.' });
    return;
  }
  const user = request.authUser;
  response.json({ user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    roleLabel: roleLabels[user.role],
    shiftId: user.shiftId,
    homePath: rolePaths[user.role],
  } });
}

export function logout(_request: Request, response: Response): void {
  response.clearCookie(SESSION_COOKIE, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'strict',
    path: '/',
  });
  response.status(200).json({ message: 'Sessão terminada com sucesso.' });
>>>>>>> 5224278 (feat(sprint-2): concluir RF01, testes e documentação da sprint 2)
}
