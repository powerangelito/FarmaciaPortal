export interface UsuarioBaseDto {
  username: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string | null;
  email: string;
  rolid: number;
  cedulaProfesional: string | null;
}

export interface RegisterDto extends UsuarioBaseDto {
  password: string;
}

export type UpdateUsuarioDto = UsuarioBaseDto;

export interface UsuarioEstatusDto {
  activo: boolean;
}

export interface ResetPasswordDto {
  password: string;
}

export interface ApiResponse {
  message: string;
}

export interface RegisterResponse extends ApiResponse {
  usuarioid: number;
}
