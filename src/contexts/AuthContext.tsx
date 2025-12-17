import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchUser } from "../api";

type AuthContextType = {
  token: string | null;
  user: { 
    id: number; 
    username: string; 
    email: string; 
    role?: 'admin' | 'authority' | 'citizen';
    department?: { id: number; name: string } | null;
  } | null;
  isAuthenticated: boolean;
  setToken: (t: string | null) => void;
  setUser: (u: any) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) {
      setToken(t);
      (async () => {
        try {
          const u = await fetchUser(t);
          setUser(u);
        } catch {}
      })();
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ token, user, isAuthenticated: !!token, setToken, setUser, logout }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
