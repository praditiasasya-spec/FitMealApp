import { useState } from 'react';
import type { AuthSession, UserRole } from '@/types/auth';

const GUEST_SESSION: AuthSession = {
  userId: 'guest',
  name: 'Guest',
  email: '',
  role: 'guest',
  isAuthenticated: false,
};

export function useAuth() {
  const [session, setSession] = useState<AuthSession>(GUEST_SESSION);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string, role: UserRole = 'user') => {
    setIsLoading(true);
    try {
      const trimmedEmail = email.trim();
      if (!trimmedEmail || !password) {
        throw new Error('Email dan kata sandi wajib diisi.');
      }

      setSession({
        userId: 'user-1',
        name: trimmedEmail.split('@')[0] || 'Pengguna FitMeal',
        email: trimmedEmail,
        role,
        isAuthenticated: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setSession(GUEST_SESSION);
  };

  return {
    session,
    isLoading,
    login,
    logout,
  };
}
