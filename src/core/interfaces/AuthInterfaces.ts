import type { UserSession } from '../entities/User';

export interface LoginCredentials {
  username: string;
  password: string;
}

export type AuthResponse = UserSession;
