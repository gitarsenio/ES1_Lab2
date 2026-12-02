import type { RequestHandler } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { databasePool } from '../config/database.js';
import { env } from '../config/env.js';
import { isUserRole, type UserRole } from '../utils/auth.js';

const SESSION_COOKIE = 'caderneta_session';

export const requireAuth: RequestHandler = async (request, response, next) => {
  const token = request.cookies?.[SESSION_COOKIE] as string | undefined;
  if (!token) {
    response.status(401).json({ message: 'A sua sessão não está iniciada. Entre novamente.' });
    return;
  }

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
    response.status(401).json({ message: 'A sua sessão expirou ou é inválida. Entre novamente.' });
    return;
  }

  const userId = Number(payload.sub);
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    response.status(401).json({ message: 'Sessão inválida. Entre novamente.' });
    return;
  }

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
      WHERE u.id_utilizador = $1 AND u.estado = 'ACTIVO'`,
    [userId],
  );

  const user = result.rows[0];
  if (!user || !isUserRole(user.role)) {
    response.clearCookie(SESSION_COOKIE, { httpOnly: true, sameSite: 'strict', secure: env.isProduction, path: '/' });
    response.status(401).json({ message: 'A conta não está activa ou já não tem um perfil válido.' });
    return;
  }

  request.authUser = {
    id: user.id_utilizador,
    name: user.nome,
    email: user.email,
    role: user.role,
    shiftId: user.id_turno,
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
      response.status(403).json({ message: 'Não tem permissão para aceder a esta área.' });
      return;
    }
    next();
  };
}
