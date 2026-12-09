<<<<<<< HEAD
import { Router } from 'express';
import {
  createMedida,
  deleteMedida,
  listMedidas,
  listOcorrenciasAlunos,
  updateMedida,
=======

import { Router } from 'express';
import {
    createMedida,
    deleteMedida,
    listMedidas,
    listOcorrenciasAlunos,
    updateMedida,
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
} from '../controllers/medidas.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
<<<<<<< HEAD
const leitura = requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO');
const escrita = requireRole('ADMIN', 'COORDENADOR');

// RF08 e RF09: a Direcção tem acesso exclusivamente de leitura.
router.get('/medidas', requireAuth, leitura, listMedidas);
router.get('/medidas/ocorrencias-alunos', requireAuth, leitura, listOcorrenciasAlunos);
router.post('/medidas', requireAuth, escrita, createMedida);
router.put('/medidas/:id', requireAuth, escrita, updateMedida);
router.delete('/medidas/:id', requireAuth, escrita, deleteMedida);

export default router;
=======
router.use(requireAuth);

// RF08 & RF09: leitura disponível aos três perfis autenticados.
router.get('/medidas', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), listMedidas);
router.get('/medidas/ocorrencias-alunos', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), listOcorrenciasAlunos);

// RF08 & RF09: Direcção tem acesso exclusivamente de leitura.
router.post('/medidas', requireRole('ADMIN', 'COORDENADOR'), createMedida);
router.put('/medidas/:id', requireRole('ADMIN', 'COORDENADOR'), updateMedida);
router.delete('/medidas/:id', requireRole('ADMIN', 'COORDENADOR'), deleteMedida);

export default router;
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
