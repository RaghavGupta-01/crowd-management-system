import { useQueryClient } from '@tanstack/react-query';
import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { tokenStorage } from '../utils/tokenStorage';
import { AuthContext, type AuthContextValue } from './authContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(() => tokenStorage.get());

  const login = useCallback((nextToken: string) => {
    tokenStorage.set(nextToken);
    setToken(nextToken);
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    queryClient.clear();
    setToken(null);
  }, [queryClient]);

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, login, logout],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>);
}
