export type UserRole = 'ADMIN' | 'COORDENADOR' | 'DIRECCAO';

export const roleLabels: Record<UserRole, string> = {
  ADMIN: 'Administrador',
  COORDENADOR: 'Coordenador de Turno',
  DIRECCAO: 'Direcção Escolar',
};

export const rolePaths: Record<UserRole, string> = {
  ADMIN: '/painel/administrador',
  COORDENADOR: '/painel/coordenador',
  DIRECCAO: '/painel/direccao',
};

export function isUserRole(value: unknown): value is UserRole {
  return value === 'ADMIN' || value === 'COORDENADOR' || value === 'DIRECCAO';
}
