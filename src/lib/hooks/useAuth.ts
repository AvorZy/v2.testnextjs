// lib/hooks/useAuth.ts
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../store/authStore';
import { LoginCredentials, RegisterCredentials } from '../types/auth';

export const useAuth = () => {
  const router = useRouter();
  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    clearError,
    checkAuth,
    stopSessionWatch
  } = useAuthStore();

  // Check auth on mount and start session watcher
  useEffect(() => {
    checkAuth();

    // Cleanup session watcher on unmount
    return () => {
      stopSessionWatch();
    };
  }, []);

  // Login handler with redirect
  const handleLogin = async (credentials: LoginCredentials, redirectPath = '/') => {
    try {
      await login(credentials);
      router.push(redirectPath);
    } catch (error) {
      // Error already set in store
      console.error('Login failed:', error);
    }
  };

  // Register handler with redirect
  const handleRegister = async (credentials: RegisterCredentials, redirectPath = '/') => {
    try {
      await register(credentials);
      router.push(redirectPath);
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  // Logout handler with redirect
  const handleLogout = async (redirectPath = '/auth/login') => {
    await logout();
    router.push(redirectPath);
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    clearError
  };
};

// Protected route hook
export const useRequireAuth = (redirectPath = '/auth/login') => {
  const router = useRouter();
  const { isAuthenticated, isLoading, checkAuth } = useAuthStore();

  useEffect(() => {
    const init = async () => {
      await checkAuth();
    };
    init();
  }, []);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push(redirectPath);
    }
  }, [isAuthenticated, isLoading, router, redirectPath]);

  return { isAuthenticated, isLoading };
};