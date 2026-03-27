"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface MockUser {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  firm: string;
}

const MOCK_USERS: Record<string, { password: string; user: MockUser }> = {
  "sharma@lexai.in": {
    password: "lexai123",
    user: { id: "u1", name: "Adv. Ranjit Sharma", initials: "RS", email: "sharma@lexai.in", role: "Lead Counsel", firm: "Sharma & Associates" },
  },
  "meera@lexai.in": {
    password: "lexai123",
    user: { id: "u2", name: "Meera Desai", initials: "MD", email: "meera@lexai.in", role: "Senior Associate", firm: "Sharma & Associates" },
  },
  "vikram@lexai.in": {
    password: "lexai123",
    user: { id: "u3", name: "Vikram Kumar", initials: "VK", email: "vikram@lexai.in", role: "Research Associate", firm: "Sharma & Associates" },
  },
};

interface AuthCtx {
  user: MockUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]       = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lexai_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
    await new Promise(r => setTimeout(r, 900)); // simulate network
    const record = MOCK_USERS[email.toLowerCase().trim()];
    if (!record) return { ok: false, error: "No account found for this email." };
    if (record.password !== password) return { ok: false, error: "Incorrect password." };
    setUser(record.user);
    localStorage.setItem("lexai_user", JSON.stringify(record.user));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("lexai_user");
  };

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
