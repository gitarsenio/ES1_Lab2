import { Pool } from 'pg';
import { env } from './env.js';

<<<<<<< HEAD
/** Pool de ligações partilhado pela aplicação para comunicar com PostgreSQL. */
=======
>>>>>>> 5224278 (feat(sprint-2): concluir RF01, testes e documentação da sprint 2)
export const databasePool = new Pool({
  host: env.database.host,
  port: env.database.port,
  database: env.database.name,
  user: env.database.user,
  password: env.database.password,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
<<<<<<< HEAD
});

databasePool.on('error', (error: Error) => {
  console.error('Erro inesperado numa ligação inactiva ao PostgreSQL:', error.message);
=======
  statement_timeout: 10_000,
});

databasePool.on('error', (error: Error) => {
  console.error('Erro numa ligação inactiva ao PostgreSQL:', error.message);
>>>>>>> 5224278 (feat(sprint-2): concluir RF01, testes e documentação da sprint 2)
});
