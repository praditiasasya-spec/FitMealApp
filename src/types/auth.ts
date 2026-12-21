export type UserRole = 'guest' | 'user' | 'admin' | 'super_admin';

export interface AuthSession {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  isAuthenticated: boolean;
}
