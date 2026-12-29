import apiClient from '../sources/api.client';
import type { User } from '../../core/entities/User';
import type { Role } from '../../core/entities/Role';

import type {
  RegisterDto,
  UpdateUsuarioDto,
  UsuarioEstatusDto,
  ResetPasswordDto,
  ApiResponse,
  RegisterResponse,
} from '../../core/interfaces/UserInterfaces';

export const userRepository = {
  async obtenerUsuarios(): Promise<User[]> {
    const { data } = await apiClient.get<User[]>('/usuarios');
    return data;
  },

  async obtenerUsuario(id: number): Promise<User> {
    const { data } = await apiClient.get<User>(`/usuarios/${id}`);
    return data;
  },

  async obtenerRoles(): Promise<Role[]> {
    const { data } = await apiClient.get<Role[]>('/usuarios/roles');
    return data;
  },

  async registrar(dto: RegisterDto): Promise<RegisterResponse> {
    const { data } = await apiClient.post<RegisterResponse>('/usuarios/registrar', dto);

    return data;
  },

  async actualizar(id: number, dto: UpdateUsuarioDto): Promise<ApiResponse> {
    const { data } = await apiClient.put<ApiResponse>(`/usuarios/${id}`, dto);
    return data;
  },

  async cambiarEstatus(id: number, dto: UsuarioEstatusDto): Promise<ApiResponse> {
    const { data } = await apiClient.patch<ApiResponse>(`/usuarios/${id}/estatus`, dto);

    return data;
  },

  async restablecerPassword(id: number, dto: ResetPasswordDto): Promise<ApiResponse> {
    const { data } = await apiClient.patch<ApiResponse>(`/usuarios/${id}/password`, dto);

    return data;
  },
};
