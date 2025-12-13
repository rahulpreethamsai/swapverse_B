import  { createContext, useState, useEffect, useContext} from 'react';
import type { ReactNode } from 'react';

interface UserData {
  _id: string;
  name: string;
  email: string;
  token: string;
  role?: "admin" | "user" | string;
  phone?: string;
  location?: string | { city: string }; 
  kycStatus?: "pending" | "verified" | "rejected";
  trust?: { score: number; totalRaters: number; incidents: number }; 
  badges?: string[];
}

interface AuthContextType {
  user: UserData | null;
  login: (userData: UserData) => void;
  logout: () => void;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        
        const parsedUser: UserData = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch(e) {
        console.error("Failed to parse user from localStorage", e);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = (userData: UserData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};