import apiClient from '../sources/api.client';
import type { UserSession } from '../../core/entities/User';
import type { LoginCredentials, AuthResponse } from '../../core/interfaces/AuthInterfaces';

export const loginRemote = async (credentials: LoginCredentials): Promise<UserSession> => {
  // Aquí usamos el AuthResponse para lo que viene del API de C#
  const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);
  
  // Retornamos el objeto mapeado a UserSession
  return {
    token: data.token,
    nombreCompleto: data.nombreCompleto,
    rol: data.rol
  };
};