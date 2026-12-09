import type { CookieOptions, Response } from 'express';
import { env } from '../config/env.js';

export const SESSION_COOKIE = 'caderneta_session';
export const SESSION_MAX_AGE_MS = 60 * 60 * 1000;

export function sessionCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'strict',
    path: '/',
  };
}

export function clearSessionCookie(response: Response): void {
  response.clearCookie(SESSION_COOKIE, sessionCookieOptions());
}
