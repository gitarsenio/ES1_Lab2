import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import healthRoutes from './routes/health.routes.js';
import authRoutes from './routes/auth.routes.js';
import accessRoutes from './routes/access.routes.js';
import alunosRoutes from './routes/alunos.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const frontendDirectory = resolve(currentDirectory, '../../frontend/dist');
const indexFile = resolve(frontendDirectory, 'index.html');

export const app = express();
app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-origin' } }));
app.use(express.json({ limit: '32kb' }));
app.use(cookieParser());

app.use('/api', healthRoutes);
app.use('/api', authRoutes);
app.use('/api', accessRoutes);
app.use('/api', alunosRoutes);
app.use('/api', (_request, response) => response.status(404).json({ message: 'Endpoint da API não encontrado.' }));

if (existsSync(indexFile)) {
  app.use(express.static(frontendDirectory, { index: false, fallthrough: true }));
  app.get(/^(?!\/api(?:\/|$)).*/, (_request, response) => response.sendFile(indexFile));
} else {
  app.get(/^(?!\/api(?:\/|$)).*/, (_request, response) => {
    response.status(503).type('text').send('Frontend ainda não compilado. Execute npm run dev na pasta frontend durante o desenvolvimento ou npm run build para produção.');
  });
}

app.use(errorHandler);
