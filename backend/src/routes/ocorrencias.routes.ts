import { Router } from 'express';
import { createOcorrencia, listOcorrencias } from '../controllers/ocorrencias.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(requireAuth);
router.get('/ocorrencias', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), listOcorrencias);
router.post('/ocorrencias', requireRole('ADMIN', 'COORDENADOR'), createOcorrencia);
export default router;
