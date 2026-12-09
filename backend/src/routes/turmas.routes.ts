import { Router } from 'express';
import { createTurma, deleteTurma, listOpcoesTurma, listTurmas, updateTurma } from '../controllers/turmas.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
const leitura = requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO');
const escrita = requireRole('ADMIN', 'COORDENADOR');

router.get('/turmas', requireAuth, leitura, listTurmas);
router.get('/turmas/opcoes', requireAuth, leitura, listOpcoesTurma);
router.post('/turmas', requireAuth, escrita, createTurma);
router.put('/turmas/:id', requireAuth, escrita, updateTurma);
router.delete('/turmas/:id', requireAuth, escrita, deleteTurma);

export default router;
