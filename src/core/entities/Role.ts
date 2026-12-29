export const ROLES = {
  ADMINISTRADOR: 'Administrador',
  DOCTOR: 'Doctor',
  CAJERO: 'Cajero',
} as const;

export type RoleName = (typeof ROLES)[keyof typeof ROLES];

export interface Role {
  rolid: number;
  nombreRol: string;
}
