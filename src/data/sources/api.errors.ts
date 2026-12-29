import { isAxiosError } from 'axios';

interface ApiErrorResponse {
  message?: string;
  title?: string;
  errors?: Record<string, string[]>;
}

export const getApiError = (error: unknown, fallback = 'Ocurrió un error al procesar la solicitud.'): string => {
  if (!isAxiosError<ApiErrorResponse | string>(error)) {
    return fallback;
  }

  if (!error.response) {
    return 'No fue posible establecer conexión con el servidor.';
  }

  const { status, data } = error.response;

  if (status === 403) {
    return 'No tienes permisos para realizar esta operación.';
  }

  if (typeof data === 'string' && data.trim()) {
    return data;
  }

  if (typeof data === 'object' && data !== null) {
    if (data.errors) {
      const messages = Object.values(data.errors).flat();

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }

    if (data.message) return data.message;
  }

  if (status === 401) {
    return 'Credenciales incorrectas o sesión expirada.';
  }

  return fallback;
};
