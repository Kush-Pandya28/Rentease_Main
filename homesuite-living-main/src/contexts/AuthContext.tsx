import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: { name: string; email: string; phone: string; password: string; city: string }) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// Mock users for demo
const MOCK_USERS: (User & { password: string })[] = [
  { id: "u1", name: "Ananya Verma", email: "ananya@example.com", phone: "9876543210", city: "Bangalore", role: "user", password: "password123" },
  { id: "admin1", name: "Admin User", email: "admin@rentease.com", phone: "9999999999", city: "Mumbai", role: "admin", password: "admin123" },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("rentease_user");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { localStorage.removeItem("rentease_user"); }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem("rentease_user", JSON.stringify(userData));
      return true;
    }
    // Check registered users
    const registered = JSON.parse(localStorage.getItem("rentease_registered") || "[]");
    const regUser = registered.find((u: any) => u.email === email && u.password === password);
    if (regUser) {
      const { password: _, ...userData } = regUser;
      setUser(userData);
      localStorage.setItem("rentease_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signup = async (data: { name: string; email: string; phone: string; password: string; city: string }): Promise<boolean> => {
    const registered = JSON.parse(localStorage.getItem("rentease_registered") || "[]");
    if (registered.some((u: any) => u.email === data.email) || MOCK_USERS.some((u) => u.email === data.email)) {
      return false;
    }
    const newUser = { id: `u${Date.now()}`, name: data.name, email: data.email, phone: data.phone, city: data.city, role: "user" as const, password: data.password };
    registered.push(newUser);
    localStorage.setItem("rentease_registered", JSON.stringify(registered));
    const { password: _, ...userData } = newUser;
    setUser(userData);
    localStorage.setItem("rentease_user", JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("rentease_user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isAdmin: user?.role === "admin", login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
