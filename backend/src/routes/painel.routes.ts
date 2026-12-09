import { Router } from 'express';
import { getResumoPainel } from '../controllers/painel.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
router.get('/painel/resumo', requireAuth, requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), getResumoPainel);
export default router;
