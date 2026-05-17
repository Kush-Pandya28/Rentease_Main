import { createContext, useContext, useState, useEffect, ReactNode } from "react";

/** Session length from login; refresh is allowed until this time passes, then user must log in again. */
const SESSION_DURATION_MS = 30 * 60 * 1000;

const USER_KEY = "rentease_user";
const EXPIRES_KEY = "rentease_session_expires_at";

function readExpiryMs(): number | null {
  const raw = localStorage.getItem(EXPIRES_KEY);
  if (raw == null) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function setSessionExpiryFromNow() {
  localStorage.setItem(EXPIRES_KEY, String(Date.now() + SESSION_DURATION_MS));
}

function isSessionExpired(): boolean {
  const exp = readExpiryMs();
  if (exp == null) return false;
  return Date.now() >= exp;
}

function clearStoredSession() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(EXPIRES_KEY);
}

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
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User | null>;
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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(USER_KEY);
    if (!stored) {
      setIsLoading(false);
      return;
    }
    try {
      if (isSessionExpired()) {
        clearStoredSession();
        setUser(null);
      } else {
        const parsed = JSON.parse(stored) as User;
        if (readExpiryMs() == null) {
          setSessionExpiryFromNow();
        }
        setUser(parsed);
      }
    } catch {
      clearStoredSession();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    const tick = () => {
      if (isSessionExpired()) {
        setUser(null);
        clearStoredSession();
      }
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [user]);

  const login = async (email: string, password: string): Promise<User | null> => {
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem(USER_KEY, JSON.stringify(userData));
      setSessionExpiryFromNow();
      return userData;
    }
    const registered = JSON.parse(localStorage.getItem("rentease_registered") || "[]");
    const regUser = registered.find((u: any) => u.email === email && u.password === password);
    if (regUser) {
      const { password: _, ...userData } = regUser;
      setUser(userData);
      localStorage.setItem(USER_KEY, JSON.stringify(userData));
      setSessionExpiryFromNow();
      return userData;
    }
    return null;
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
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setSessionExpiryFromNow();
    return true;
  };

  const logout = () => {
    setUser(null);
    clearStoredSession();
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isAdmin: user?.role === "admin", isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
