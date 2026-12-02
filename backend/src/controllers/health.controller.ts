import type { Request, Response } from 'express';
import { databasePool } from '../config/database.js';

export async function health(_request: Request, response: Response): Promise<void> {
  try {
    const result = await databasePool.query<{ database_name: string }>('SELECT current_database() AS database_name');
    response.status(200).json({
      status: 'ok',
      api: 'online',
      database: { status: 'connected', name: result.rows[0]?.database_name ?? 'desconhecida' },
      checkedAt: new Date().toISOString(),
    });
  } catch {
    response.status(503).json({
      status: 'degraded',
      api: 'online',
      database: { status: 'disconnected' },
      message: 'A API está activa, mas não conseguiu comunicar com PostgreSQL.',
      checkedAt: new Date().toISOString(),
    });
  }
}
