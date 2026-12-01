import express from 'express';
<<<<<<< HEAD
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import healthRoutes from './routes/health.routes.js';
import authRoutes from './routes/auth.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const frontendDirectory = resolve(currentDirectory, '../../frontend');

export const app = express();

app.disable('x-powered-by');
app.use(express.json());

// Rotas da API ficam sob o prefixo /api.
app.use('/api', healthRoutes);
app.use('/api', authRoutes);

// O Express também disponibiliza os ficheiros estáticos do frontend.
app.use(express.static(frontendDirectory));

app.use((_request, response) => {
  response.status(404).json({ message: 'Recurso não encontrado.' });
});
=======
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import healthRoutes from './routes/health.routes.js';
import authRoutes from './routes/auth.routes.js';
import accessRoutes from './routes/access.routes.js';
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
app.use('/api', (_request, response) => response.status(404).json({ message: 'Endpoint da API não encontrado.' }));

if (existsSync(indexFile)) {
  app.use(express.static(frontendDirectory, { index: false, fallthrough: true }));
  app.get(/^(?!\/api(?:\/|$)).*/, (_request, response) => response.sendFile(indexFile));
} else {
  app.get(/^(?!\/api(?:\/|$)).*/, (_request, response) => {
    response.status(503).type('text').send(
      'Frontend ainda não compilado. Em desenvolvimento, execute npm run dev na pasta frontend e abra http://localhost:5173. Para produção, execute npm run build na pasta frontend.',
    );
  });
}
>>>>>>> 5224278 (feat(sprint-2): concluir RF01, testes e documentação da sprint 2)

app.use(errorHandler);
