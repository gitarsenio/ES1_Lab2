import { Router } from 'express';
import { createOcorrencia, listOcorrencias } from '../controllers/ocorrencias.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
<<<<<<< HEAD
const leitura = requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO');
const escrita = requireRole('ADMIN', 'COORDENADOR');

// RF05 a RF07: a Direcção consulta, sem registar ocorrências.
router.get('/ocorrencias', requireAuth, leitura, listOcorrencias);
router.post('/ocorrencias', requireAuth, escrita, createOcorrencia);

=======
router.use(requireAuth);
router.get('/ocorrencias', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), listOcorrencias);
router.post('/ocorrencias', requireRole('ADMIN', 'COORDENADOR'), createOcorrencia);
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
export default router;
