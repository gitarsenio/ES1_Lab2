import type { RequestHandler } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { databasePool } from '../config/database.js';
import { env } from '../config/env.js';
import { isUserRole, type UserRole } from '../utils/auth.js';
import { SESSION_COOKIE, clearSessionCookie } from '../utils/session.js';

type AccountRow = {
  id_utilizador: number;
  nome: string;
  email: string;
  role: string;
  id_turno: number | null;
  turno: string | null;
};

export const requireAuth: RequestHandler = async (request, response, next) => {
  const token = request.cookies?.[SESSION_COOKIE] as string | undefined;
  if (!token) {
    response.status(401).json({ message: 'A sua sessão não está iniciada. Entre novamente.' });
    return;
  }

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
    response.status(401).json({ message: 'A sua sessão expirou ou é inválida. Entre novamente.' });
    return;
  }

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    response.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
    return;
  }

  // A conta e o perfil são lidos em cada pedido: uma conta desactivada ou um perfil
  // alterado perde o acesso imediatamente, sem esperar pela expiração do token.
  const result = await databasePool.query<AccountRow>(
    `SELECT u.id_utilizador, u.nome, u.email, p.designacao AS role, u.id_turno, tu.designacao AS turno
       FROM utilizador u
       JOIN perfil p ON p.id_perfil = u.id_perfil
       LEFT JOIN turno tu ON tu.id_turno = u.id_turno
      WHERE u.id_utilizador = $1 AND u.estado = 'ACTIVO'`,
    [userId],
  );

  const account = result.rows[0];
  if (!account || !isUserRole(account.role)) {
    clearSessionCookie(response);
    response.status(401).json({ message: 'A conta não está activa ou já não tem um perfil válido.' });
    return;
  }

  request.authUser = {
    id: account.id_utilizador,
    name: account.nome,
    email: account.email,
    role: account.role as UserRole,
    shiftId: account.id_turno,
    shiftName: account.turno,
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
      response.status(403).json({ message: 'Não tem permissão para esta operação.' });
      return;
    }
    next();
  };
}
