import type { Request, Response } from 'express';
import { databasePool } from '../config/database.js';

export async function health(_request: Request, response: Response): Promise<void> {
  try {
<<<<<<< HEAD
    await databasePool.query('SELECT 1');
    response.status(200).json({ status: 'ok', api: 'online', database: { status: 'connected' }, checkedAt: new Date().toISOString() });
=======
    const result = await databasePool.query<{ database_name: string }>('SELECT current_database() AS database_name');
    response.status(200).json({
      status: 'ok',
      api: 'online',
      database: { status: 'connected', name: result.rows[0]?.database_name ?? 'desconhecida' },
      checkedAt: new Date().toISOString(),
    });
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  } catch {
    response.status(503).json({
      status: 'degraded',
      api: 'online',
      database: { status: 'disconnected' },
<<<<<<< HEAD
      message: 'A API está activa, mas não consegue comunicar com o PostgreSQL.',
=======
      message: 'A API está activa, mas não conseguiu comunicar com PostgreSQL.',
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      checkedAt: new Date().toISOString(),
    });
  }
}
