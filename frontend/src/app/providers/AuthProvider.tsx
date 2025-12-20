/**
 * AuthContext - Contexto de autenticación global
 * Gestiona el estado de autenticación y acciones relacionadas
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authRepository } from '@/core/infrastructure/repositories';
import { storageService, STORAGE_KEYS } from '@/core/infrastructure/storage/sessionStorage';
import type { AuthUser, LoginCredentials, RegisterData } from '@/shared/types';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Verificar si hay un usuario almacenado al cargar
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedUser = storageService.getItem<AuthUser>(STORAGE_KEYS.USER);
        const token = storageService.getItem<string>(STORAGE_KEYS.ACCESS_TOKEN);

        if (storedUser && token) {
          // Intentar obtener datos actualizados del usuario
          try {
            const currentUser = await authRepository.getCurrentUser();
            setUser(currentUser);
          } catch {
            // Si falla, usar el usuario almacenado
            setUser(storedUser);
          }
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await authRepository.login(credentials);
      setUser(response.user);
    } catch (error) {
      throw error;
    }
  };

  const register = async (data: RegisterData) => {
    try {
      const response = await authRepository.register(data);
      setUser(response.user);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authRepository.logout();
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setUser(null);
    }
  };

  const refreshUser = async () => {
    try {
      const currentUser = await authRepository.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error('Error refreshing user:', error);
      setUser(null);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook personalizado para usar el contexto
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
