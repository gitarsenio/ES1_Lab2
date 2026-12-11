import { Router } from 'express';
import { createOcorrencia, listOcorrencias } from '../controllers/ocorrencias.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
const leitura = requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO');
const escrita = requireRole('ADMIN', 'COORDENADOR');

// RF05 a RF07: a Direcção consulta, sem registar ocorrências.
router.get('/ocorrencias', requireAuth, leitura, listOcorrencias);
router.post('/ocorrencias', requireAuth, escrita, createOcorrencia);

export default router;
