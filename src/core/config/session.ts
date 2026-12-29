import type { UserSession } from '../entities/User';
import { ROLES } from '../entities/Role';

const SESSION_KEY = 'farmacia_session';
const TOKEN_KEY = 'token';

export const saveSession = (session: UserSession): void => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  localStorage.setItem(TOKEN_KEY, session.token);
};

export const clearSession = (): void => {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(TOKEN_KEY);
};

export const getSession = (): UserSession | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);

    if (!raw) return null;

    const session = JSON.parse(raw) as UserSession;

    if (
      !session.token ||
      !Object.values(ROLES).includes(session.rol) ||
      session.token !== localStorage.getItem(TOKEN_KEY)
    ) {
      clearSession();
      return null;
    }

    const payload = session.token.split('.')[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const claims = JSON.parse(atob(base64));

    if (typeof claims.exp !== 'number' || claims.exp * 1000 <= Date.now()) {
      clearSession();
      return null;
    }

    return session;
  } catch {
    clearSession();
    return null;
  }
};
