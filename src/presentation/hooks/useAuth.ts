import { useState } from 'react';
import { loginRemote } from '../../data/repositories/AuthRepository';
import { getApiError } from '../../data/sources/api.errors';
import { saveSession, clearSession } from '../../core/config/session';
import type { LoginCredentials } from '../../core/interfaces/AuthInterfaces';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials) => {
    setLoading(true);
    setError(null);

    try {
      const user = await loginRemote(credentials);

      saveSession(user);

      return user;
    } catch (err: unknown) {
      clearSession();
      setError(getApiError(err, 'Credenciales incorrectas.'));

      return null;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearSession();
  };

  return { login, logout, loading, error };
};
