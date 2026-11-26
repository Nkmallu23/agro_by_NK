import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { apiFetch } from '../config/api';

const AuthContext = createContext();

const TOKEN_KEY = 'agroguide-admin-token';
const USER_KEY = 'agroguide-admin-user';

export function AuthProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const user = localStorage.getItem(USER_KEY);
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem(TOKEN_KEY) || null;
    } catch {
      return null;
    }
  });

  const isAdmin = useMemo(() => !!token && !!adminUser, [token, adminUser]);

  const login = useCallback(async (username, password) => {
    try {
      const res = await apiFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.token) {
        return {
          success: false,
          error: data.message || 'Invalid credentials',
        };
      }
      const { token: newToken, user } = data;
      setToken(newToken);
      setAdminUser(user || { username });
      try {
        localStorage.setItem(TOKEN_KEY, newToken);
        localStorage.setItem(USER_KEY, JSON.stringify(user || { username }));
      } catch {
        // localStorage unavailable
      }
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.message || 'Login failed',
      };
    }
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setAdminUser(null);
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {
      // localStorage unavailable
    }
  }, []);

  const value = useMemo(
    () => ({ isAdmin, login, logout, adminUser, token }),
    [isAdmin, login, logout, adminUser, token]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
