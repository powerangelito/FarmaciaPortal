import type { RoleName } from './Role';

export interface UserSession {
  token: string;
  nombreCompleto: string;
  rol: RoleName;
}

export interface User {
  usuarioid: number;
  username: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string | null;
  nombreCompleto: string;
  email: string;
  rolid: number;
  rol: string;
  activo: boolean;
  cedulaProfesional: string | null;
  ultimoAcceso: string | null;
}
