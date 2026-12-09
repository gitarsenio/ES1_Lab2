import { Router } from 'express';
<<<<<<< HEAD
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
=======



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
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

export default router;
