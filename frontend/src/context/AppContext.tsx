// App Context
import { ReactNode, createContext, useContext, useMemo, useState } from 'react';

interface AppContextType {
  appName: string;
  version: string;
  isAuthenticated: boolean;
  currentUser: string;
  login: (email: string, password: string, remember: boolean) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const storageKey = 'natagest-auth';
  const appName = import.meta.env.VITE_APP_NAME || 'AquaSchool';
  const rememberedUser = typeof window !== 'undefined'
    ? window.localStorage.getItem(storageKey)
    : null;

  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(rememberedUser));
  const [currentUser, setCurrentUser] = useState(rememberedUser || '');

  const value = useMemo<AppContextType>(() => ({
    appName,
    version: '1.0.0',
    isAuthenticated,
    currentUser,
    login: (email: string, password: string, remember: boolean) => {
      if (!email.trim() || !password.trim()) {
        return false;
      }

      setIsAuthenticated(true);
      setCurrentUser(email);

      if (remember) {
        window.localStorage.setItem(storageKey, email);
      } else {
        window.localStorage.removeItem(storageKey);
      }

      return true;
    },
    logout: () => {
      setIsAuthenticated(false);
      setCurrentUser('');
      window.localStorage.removeItem(storageKey);
    },
  }), [appName, currentUser, isAuthenticated]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
