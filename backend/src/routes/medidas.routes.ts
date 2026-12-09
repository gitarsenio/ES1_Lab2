import { Router } from 'express';
import {
  createMedida,
  deleteMedida,
  listMedidas,
  listOcorrenciasAlunos,
  updateMedida,
} from '../controllers/medidas.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
const leitura = requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO');
const escrita = requireRole('ADMIN', 'COORDENADOR');

// RF08 e RF09: a Direcção tem acesso exclusivamente de leitura.
router.get('/medidas', requireAuth, leitura, listMedidas);
router.get('/medidas/ocorrencias-alunos', requireAuth, leitura, listOcorrenciasAlunos);
router.post('/medidas', requireAuth, escrita, createMedida);
router.put('/medidas/:id', requireAuth, escrita, updateMedida);
router.delete('/medidas/:id', requireAuth, escrita, deleteMedida);

export default router;
