import React, { createContext, useContext, useState, useEffect } from 'react';

type UserContextType = {
  isAuthenticated: boolean;
  user: any;
  login: (userData: any) => void;
  logout: () => void;
  loading: boolean;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Check for saved authentication on mount
  useEffect(() => {
    const checkAuth = () => {
      const progress = localStorage.getItem('onboarding_progress');
      if (progress) {
        setIsAuthenticated(true);
        setUser({ hasCompletedOnboarding: true, name: 'User' });
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = (userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
    setLoading(false);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('onboarding_progress');
    setLoading(true);
  };

  return (
    <UserContext.Provider value={{ isAuthenticated, user, login, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
};

export { AuthProvider, useAuth };
