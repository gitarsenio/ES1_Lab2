import { Router } from 'express';
import { createAluno, deleteAluno, listAlunos, updateAluno } from '../controllers/alunos.controller.js';
import { getHistoricoAluno } from '../controllers/historico.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
const leitura = requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO');
const escrita = requireRole('ADMIN', 'COORDENADOR');

// RF04: a Direcção tem acesso exclusivamente de leitura.
router.get('/alunos', requireAuth, leitura, listAlunos);
router.post('/alunos', requireAuth, escrita, createAluno);
router.put('/alunos/:id', requireAuth, escrita, updateAluno);
router.delete('/alunos/:id', requireAuth, escrita, deleteAluno);

// RF10: histórico individual disponível aos três perfis, com filtro por turno no controlador.
router.get('/alunos/:id/historico', requireAuth, leitura, getHistoricoAluno);

export default router;
