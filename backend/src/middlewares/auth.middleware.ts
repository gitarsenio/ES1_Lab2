import type { RequestHandler } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { databasePool } from '../config/database.js';
import { env } from '../config/env.js';
import { isUserRole, type UserRole } from '../utils/auth.js';
<<<<<<< HEAD
import { SESSION_COOKIE, clearSessionCookie } from '../utils/session.js';

type AccountRow = {
  id_utilizador: number;
  nome: string;
  email: string;
  role: string;
  id_turno: number | null;
  turno: string | null;
};
=======

const SESSION_COOKIE = 'caderneta_session';
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

export const requireAuth: RequestHandler = async (request, response, next) => {
  const token = request.cookies?.[SESSION_COOKIE] as string | undefined;
  if (!token) {
    response.status(401).json({ message: 'A sua sessão não está iniciada. Entre novamente.' });
    return;
  }

<<<<<<< HEAD
  let userId: number;
  try {
    const decoded = jwt.verify(token, env.jwtSecret, { issuer: 'caderneta-digital' });
    if (typeof decoded === 'string' || typeof (decoded as JwtPayload).sub !== 'string') {
      response.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
      return;
    }
    userId = Number((decoded as JwtPayload).sub);
  } catch {
    clearSessionCookie(response);
=======
  let payload: JwtPayload;
  try {
    const decoded = jwt.verify(token, env.jwtSecret, { issuer: 'caderneta-digital' });
    if (typeof decoded === 'string' || typeof decoded.sub !== 'string') {
      response.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
      return;
    }
    payload = decoded;
  } catch {
    response.clearCookie(SESSION_COOKIE, { httpOnly: true, sameSite: 'strict', secure: env.isProduction, path: '/' });
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
    response.status(401).json({ message: 'A sua sessão expirou ou é inválida. Entre novamente.' });
    return;
  }

<<<<<<< HEAD
=======
  const userId = Number(payload.sub);
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    response.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
    return;
  }

<<<<<<< HEAD
  // A conta e o perfil são lidos em cada pedido: uma conta desactivada ou um perfil
  // alterado perde o acesso imediatamente, sem esperar pela expiração do token.
  const result = await databasePool.query<AccountRow>(
    `SELECT u.id_utilizador, u.nome, u.email, p.designacao AS role, u.id_turno, tu.designacao AS turno
       FROM utilizador u
       JOIN perfil p ON p.id_perfil = u.id_perfil
       LEFT JOIN turno tu ON tu.id_turno = u.id_turno
=======
  // A conta e o perfil são consultados em cada pedido protegido.
  // Assim, uma conta desactivada ou um perfil alterado perde acesso imediatamente.
  const result = await databasePool.query<{
    id_utilizador: number;
    nome: string;
    email: string;
    role: string;
    id_turno: number | null;
  }>(
    `SELECT u.id_utilizador, u.nome, u.email, p.designacao AS role, u.id_turno
       FROM utilizador u
       JOIN perfil p ON p.id_perfil = u.id_perfil
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      WHERE u.id_utilizador = $1 AND u.estado = 'ACTIVO'`,
    [userId],
  );

<<<<<<< HEAD
  const account = result.rows[0];
  if (!account || !isUserRole(account.role)) {
    clearSessionCookie(response);
=======
  const user = result.rows[0];
  if (!user || !isUserRole(user.role)) {
    response.clearCookie(SESSION_COOKIE, { httpOnly: true, sameSite: 'strict', secure: env.isProduction, path: '/' });
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
    response.status(401).json({ message: 'A conta não está activa ou já não tem um perfil válido.' });
    return;
  }

  request.authUser = {
<<<<<<< HEAD
    id: account.id_utilizador,
    name: account.nome,
    email: account.email,
    role: account.role as UserRole,
    shiftId: account.id_turno,
    shiftName: account.turno,
=======
    id: user.id_utilizador,
    name: user.nome,
    email: user.email,
    role: user.role,
    shiftId: user.id_turno,
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  };
  next();
};

export function requireRole(...allowedRoles: UserRole[]): RequestHandler {
  return (request, response, next) => {
    if (!request.authUser) {
      response.status(401).json({ message: 'Inicie sessão para continuar.' });
      return;
    }
    if (!allowedRoles.includes(request.authUser.role)) {
<<<<<<< HEAD
      response.status(403).json({ message: 'Não tem permissão para esta operação.' });
=======
      response.status(403).json({ message: 'Não tem permissão para aceder a esta área.' });
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      return;
    }
    next();
  };
}
