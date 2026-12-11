import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { databasePool } from '../config/database.js';
import { env } from '../config/env.js';
import { roleLabels, rolePaths, isUserRole } from '../utils/auth.js';
import { SESSION_COOKIE, SESSION_MAX_AGE_MS, sessionCookieOptions } from '../utils/session.js';

type LoginRow = {
  id_utilizador: number;
  nome: string;
  email: string;
  senha: string;
  estado: string;
  role: string;
  id_turno: number | null;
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
  if (!email || email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    response.status(400).json({ message: 'Introduza um endereço de e-mail válido.' });
    return;
  }
  if (!passwordValue || passwordValue.length > 128) {
    response.status(400).json({ message: 'Introduza a palavra-passe (máximo de 128 caracteres).' });
    return;
  }

  const result = await databasePool.query<LoginRow>(
    `SELECT u.id_utilizador, u.nome, u.email, u.senha, u.estado,
            p.designacao AS role, u.id_turno, tu.designacao AS turno
       FROM utilizador u
       JOIN perfil p ON p.id_perfil = u.id_perfil
       LEFT JOIN turno tu ON tu.id_turno = u.id_turno
      WHERE lower(u.email) = $1
      LIMIT 1`,
    [email],
  );
  const user = result.rows[0];
  const passwordMatches = await bcrypt.compare(passwordValue, user?.senha ?? UNKNOWN_ACCOUNT_HASH);
  if (!user || !passwordMatches || user.estado !== 'ACTIVO' || !isUserRole(user.role)) {
    response.status(401).json({ message: 'E-mail ou palavra-passe incorrectos, ou conta inactiva.' });
    return;
  }

  const token = jwt.sign({}, env.jwtSecret, {
    subject: String(user.id_utilizador),
    issuer: 'caderneta-digital',
    expiresIn: env.jwtExpiresIn,
  });
  response.cookie(SESSION_COOKIE, token, { ...sessionCookieOptions(), maxAge: SESSION_MAX_AGE_MS });
  response.status(200).json({ message: 'Sessão iniciada com sucesso.', user: publicUser(user) });
}

export function currentSession(request: Request, response: Response): void {
  if (!request.authUser) {
    response.status(401).json({ message: 'A sessão não está autenticada.' });
    return;
  }
  response.json({ user: publicUser(request.authUser) });
}

export function logout(_request: Request, response: Response): void {
  response.clearCookie(SESSION_COOKIE, sessionCookieOptions());
  response.status(200).json({ message: 'Sessão terminada com sucesso.' });
}
