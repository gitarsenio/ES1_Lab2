import { Router } from 'express';



import {
  createAluno,
  deleteAluno,
  getHistoricoAluno,
  listAlunos,
  listTurmas,
  updateAluno,
} from '../controllers/alunos.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(requireAuth);

// RF04 e RF10: leitura disponível aos três perfis autenticados.
router.get('/alunos', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), listAlunos);
router.get('/alunos/turmas', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), listTurmas);
router.get('/alunos/:id/historico', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), getHistoricoAluno);

// RF04: Direcção tem acesso exclusivamente de leitura.
router.post('/alunos', requireRole('ADMIN', 'COORDENADOR'), createAluno);
router.put('/alunos/:id', requireRole('ADMIN', 'COORDENADOR'), updateAluno);
router.delete('/alunos/:id', requireRole('ADMIN', 'COORDENADOR'), deleteAluno);

export default router;
