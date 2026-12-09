import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { currentSession, login, logout } from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Foram feitas demasiadas tentativas. Aguarde 15 minutos antes de tentar novamente.' },
});

router.post('/auth/login', loginLimiter, login);
router.get('/auth/me', requireAuth, currentSession);
router.post('/auth/logout', logout);
export default router;
