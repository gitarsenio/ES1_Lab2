import { Router } from 'express';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';
import type { UserRole } from '../utils/auth.js';

const router = Router();
const areas: Array<{ path: string; role: UserRole; label: string }> = [
  { path: '/access/administrator', role: 'ADMIN', label: 'Área do Administrador' },
  { path: '/access/coordinator', role: 'COORDENADOR', label: 'Área do Coordenador de Turno' },
  { path: '/access/direction', role: 'DIRECCAO', label: 'Área da Direcção Escolar' },
];

for (const area of areas) {
  router.get(area.path, requireAuth, requireRole(area.role), (request, response) => {
    response.json({
      allowed: true,
      area: area.label,
      role: request.authUser?.role,
      message: 'Perfil validado pelo servidor. Esta entrega implementa apenas o RF01.',
    });
  });
}

export default router;
