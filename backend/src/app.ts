import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { errorHandler } from './middlewares/error.middleware.js';
import accessRoutes from './routes/access.routes.js';
import alunosRoutes from './routes/alunos.routes.js';
import authRoutes from './routes/auth.routes.js';
import healthRoutes from './routes/health.routes.js';
import medidasRoutes from './routes/medidas.routes.js';
<<<<<<< HEAD
import ocorrenciasRoutes from './routes/ocorrencias.routes.js';
import painelRoutes from './routes/painel.routes.js';
import turmasRoutes from './routes/turmas.routes.js';
=======

>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const frontendDirectory = resolve(currentDirectory, '../../frontend/dist');
const indexFile = resolve(frontendDirectory, 'index.html');

export const app = express();
app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-origin' } }));
<<<<<<< HEAD
app.use((_request, response, next) => {
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});
=======
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
app.use(express.json({ limit: '32kb' }));
app.use(cookieParser());

app.use('/api', healthRoutes);
app.use('/api', authRoutes);
app.use('/api', accessRoutes);
<<<<<<< HEAD
app.use('/api', painelRoutes);
app.use('/api', turmasRoutes);
app.use('/api', alunosRoutes);
app.use('/api', ocorrenciasRoutes);
=======
app.use('/api', alunosRoutes);
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
app.use('/api', medidasRoutes);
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
