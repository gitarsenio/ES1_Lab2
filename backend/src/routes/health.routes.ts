import { Router } from 'express';
<<<<<<< HEAD
import { getHealth } from '../controllers/health.controller.js';

const healthRoutes = Router();

healthRoutes.get('/health', getHealth);

export default healthRoutes;
=======
import { health } from '../controllers/health.controller.js';

const router = Router();
router.get('/health', health);
export default router;
>>>>>>> 5224278 (feat(sprint-2): concluir RF01, testes e documentação da sprint 2)
