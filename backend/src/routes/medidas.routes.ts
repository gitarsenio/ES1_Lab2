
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
router.use(requireAuth);

// RF08 & RF09: leitura disponível aos três perfis autenticados.
router.get('/medidas', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), listMedidas);
router.get('/medidas/ocorrencias-alunos', requireRole('ADMIN', 'COORDENADOR', 'DIRECCAO'), listOcorrenciasAlunos);

// RF08 & RF09: Direcção tem acesso exclusivamente de leitura.
router.post('/medidas', requireRole('ADMIN', 'COORDENADOR'), createMedida);
router.put('/medidas/:id', requireRole('ADMIN', 'COORDENADOR'), updateMedida);
router.delete('/medidas/:id', requireRole('ADMIN', 'COORDENADOR'), deleteMedida);

export default router;