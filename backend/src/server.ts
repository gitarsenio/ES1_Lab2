import { app } from './app.js';
import { env } from './config/env.js';
import { databasePool } from './config/database.js';

<<<<<<< HEAD
const server = app.listen(env.port, () => {
  console.log(`Caderneta Digital disponível em http://localhost:${env.port}`);
  console.log(`Verificação da API: http://localhost:${env.port}/api/health`);
});

async function shutdown(): Promise<void> {
  console.log('\nA encerrar o servidor...');

  server.close(async () => {
    await databasePool.end();
    process.exit(0);
  });
}

process.on('SIGINT', () => void shutdown());
process.on('SIGTERM', () => void shutdown());
=======
async function start(): Promise<void> {
  try {
    await databasePool.query('SELECT 1');
  } catch (error) {
    const code = typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : 'desconhecido';
    console.error(`Não foi possível iniciar: PostgreSQL indisponível (código ${code}).`);
    console.error('Verifique o serviço PostgreSQL, a base caderneta_digital e as credenciais em backend/.env.');
    await databasePool.end();
    process.exitCode = 1;
    return;
  }

  const server = app.listen(env.port, () => {
    console.log(`Caderneta Digital — RF01 disponível em http://localhost:${env.port}`);
    console.log(`Verificação da API: http://localhost:${env.port}/api/health`);
    console.log('Ligação PostgreSQL: estabelecida.');
  });

  let shuttingDown = false;
  const shutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log('\nA encerrar o servidor...');
    server.close(() => {
      void databasePool.end().finally(() => { process.exitCode = 0; });
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch(async (error: unknown) => {
  console.error('Falha inesperada ao iniciar a API:', error instanceof Error ? error.message : error);
  await databasePool.end();
  process.exitCode = 1;
});
>>>>>>> 5224278 (feat(sprint-2): concluir RF01, testes e documentação da sprint 2)
