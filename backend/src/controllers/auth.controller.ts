import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { databasePool } from '../config/database.js';
import { env } from '../config/env.js';
import { roleLabels, rolePaths, isUserRole } from '../utils/auth.js';
<<<<<<< HEAD
import { SESSION_COOKIE, SESSION_MAX_AGE_MS, sessionCookieOptions } from '../utils/session.js';

type LoginRow = {
=======

const SESSION_COOKIE = 'caderneta_session';
const SESSION_MAX_AGE = 60 * 60 * 1000;

type LoginUser = {
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  id_utilizador: number;
  nome: string;
  email: string;
  senha: string;
  estado: string;
  role: string;
  id_turno: number | null;
<<<<<<< HEAD
  turno: string | null;
};

// Hash fictício usado quando o e-mail não existe, para que a resposta demore o mesmo tempo.
const UNKNOWN_ACCOUNT_HASH = bcrypt.hashSync('caderneta-digital-conta-inexistente', 10);

function publicUser(user: LoginRow | NonNullable<Request['authUser']>) {
  const role = 'role' in user ? user.role : '';
  if (!isUserRole(role)) throw new Error('Perfil de utilizador não reconhecido.');
  const id = 'id_utilizador' in user ? user.id_utilizador : user.id;
  const name = 'nome' in user ? user.nome : user.name;
  const shiftId = 'id_turno' in user ? user.id_turno : user.shiftId;
  const shiftName = 'turno' in user ? user.turno : user.shiftName;
  return {
    id,
    name,
    email: user.email,
    role,
    roleLabel: roleLabels[role],
    shiftId,
    shiftName,
    homePath: rolePaths[role],
=======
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
  if (!isUserRole(user.role)) throw new Error('Perfil de utilizador não reconhecido.');
  return {
    id: user.id_utilizador,
    name: user.nome,
    email: user.email,
    role: user.role,
    roleLabel: roleLabels[user.role],
    shiftId: user.id_turno,
    homePath: rolePaths[user.role],
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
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
<<<<<<< HEAD
=======
  const password = passwordValue;
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  if (!email || email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    response.status(400).json({ message: 'Introduza um endereço de e-mail válido.' });
    return;
  }
<<<<<<< HEAD
  if (!passwordValue || passwordValue.length > 128) {
=======
  if (!password || password.length > 128) {
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
    response.status(400).json({ message: 'Introduza a palavra-passe (máximo de 128 caracteres).' });
    return;
  }

<<<<<<< HEAD
  const result = await databasePool.query<LoginRow>(
    `SELECT u.id_utilizador, u.nome, u.email, u.senha, u.estado,
            p.designacao AS role, u.id_turno, tu.designacao AS turno
       FROM utilizador u
       JOIN perfil p ON p.id_perfil = u.id_perfil
       LEFT JOIN turno tu ON tu.id_turno = u.id_turno
=======
  const result = await databasePool.query<LoginUser>(
    `SELECT u.id_utilizador, u.nome, u.email, u.senha, u.estado,
            p.designacao AS role, u.id_turno
       FROM utilizador u
       JOIN perfil p ON p.id_perfil = u.id_perfil
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      WHERE lower(u.email) = $1
      LIMIT 1`,
    [email],
  );
  const user = result.rows[0];
<<<<<<< HEAD
  const passwordMatches = await bcrypt.compare(passwordValue, user?.senha ?? UNKNOWN_ACCOUNT_HASH);
  if (!user || !passwordMatches || user.estado !== 'ACTIVO' || !isUserRole(user.role)) {
=======
  const passwordMatches = user ? await bcrypt.compare(password, user.senha) : false;
  if (!user || user.estado !== 'ACTIVO' || !isUserRole(user.role) || !passwordMatches) {
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
    response.status(401).json({ message: 'E-mail ou palavra-passe incorrectos, ou conta inactiva.' });
    return;
  }

<<<<<<< HEAD
  const token = jwt.sign({}, env.jwtSecret, {
    subject: String(user.id_utilizador),
    issuer: 'caderneta-digital',
    expiresIn: env.jwtExpiresIn,
  });
  response.cookie(SESSION_COOKIE, token, { ...sessionCookieOptions(), maxAge: SESSION_MAX_AGE_MS });
  response.status(200).json({ message: 'Sessão iniciada com sucesso.', user: publicUser(user) });
=======
  const token = jwt.sign(
    { role: user.role },
    env.jwtSecret,
    { subject: String(user.id_utilizador), issuer: 'caderneta-digital', expiresIn: env.jwtExpiresIn },
  );
  response.cookie(SESSION_COOKIE, token, cookieOptions());
  response.status(200).json({ message: 'Autenticação efectuada com sucesso.', user: publicUser(user) });
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
}

export function currentSession(request: Request, response: Response): void {
  if (!request.authUser) {
    response.status(401).json({ message: 'A sessão não está autenticada.' });
    return;
  }
<<<<<<< HEAD
  response.json({ user: publicUser(request.authUser) });
}

export function logout(_request: Request, response: Response): void {
  response.clearCookie(SESSION_COOKIE, sessionCookieOptions());
=======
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
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  response.status(200).json({ message: 'Sessão terminada com sucesso.' });
}
