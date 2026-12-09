import type { Request, Response } from 'express';
import { databasePool } from '../config/database.js';

export async function health(_request: Request, response: Response): Promise<void> {
  try {
    await databasePool.query('SELECT 1');
    response.status(200).json({ status: 'ok', api: 'online', database: { status: 'connected' }, checkedAt: new Date().toISOString() });
  } catch {
    response.status(503).json({
      status: 'degraded',
      api: 'online',
      database: { status: 'disconnected' },
      message: 'A API está activa, mas não consegue comunicar com o PostgreSQL.',
      checkedAt: new Date().toISOString(),
    });
  }
}
