import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type UserContextType = {
  isAuthenticated: boolean;
  user: any;
  login: (userData: any) => void;
  logout: () => void;
  loading: boolean;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useAuth = (): UserContextType => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('onboarding_progress');
      if (saved) {
        const parsed = JSON.parse(saved);
        setIsAuthenticated(true);
        setUser(parsed);
      }
    } catch {
      localStorage.removeItem('onboarding_progress');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('onboarding_progress');
  }, []);

  return (
    <UserContext.Provider value={{ isAuthenticated, user, login, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
};
