import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import authService from '../services/authService';
import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from '../services/api';
import { useToast } from '../hooks/useToast';

export const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const toast = useToast();
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState(() => readStoredUser());
  const [isInitializing, setIsInitializing] = useState(() =>
    Boolean(localStorage.getItem(TOKEN_STORAGE_KEY))
  );

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function verifySession() {
      const existingToken = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (!existingToken) {
        if (isMounted) setIsInitializing(false);
        return;
      }

      try {
        const data = await authService.getCurrentUser();
        const verifiedUser = data.user || data;
        if (isMounted) {
          localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(verifiedUser));
          setUser(verifiedUser);
          setToken(existingToken);
        }
      } catch {
        if (isMounted) {
          clearSession();
        }
      } finally {
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    }

    verifySession();

    return () => {
      isMounted = false;
    };
  }, [clearSession]);

  useEffect(() => {
    function handleSessionExpired(event) {
      clearSession();
      toast?.error(
        event?.detail?.message || 'Your session has expired. Please sign in again.',
        'Session Expired'
      );
    }

    window.addEventListener('auth:expired', handleSessionExpired);
    return () => window.removeEventListener('auth:expired', handleSessionExpired);
  }, [clearSession, toast]);

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials);
    const nextToken = data.token || data.accessToken;
    const nextUser = data.user || data.customer;

    if (!nextToken || !nextUser) {
      throw new Error('Unexpected authentication response from server.');
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
    return nextUser;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    clearSession();
    toast?.info('You have been signed out safely.', 'Signed Out');
  }, [clearSession, toast]);

  const updateUser = useCallback((nextUser) => {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isInitializing,
      login,
      logout,
      updateUser,
    }),
    [user, token, isInitializing, login, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
