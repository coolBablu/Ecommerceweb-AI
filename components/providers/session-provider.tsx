"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  AuthUser,
  clearAuthSession,
  fetchAuthMe,
  getAuthToken,
  getStoredAuthUser,
  persistAuthSession,
} from "@/lib/auth-client";
import { buildApiUrl } from "@/lib/api-client";

type AuthSessionProviderProps = {
  children: React.ReactNode;
};

type AuthContextValue = {
  user: AuthUser | null;
  status: "loading" | "authenticated" | "unauthenticated";
  login: (email: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthSessionProvider({ children }: AuthSessionProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredAuthUser());
  const [status, setStatus] = useState<"loading" | "authenticated" | "unauthenticated">(() =>
    getAuthToken() ? "loading" : "unauthenticated",
  );

  async function refresh() {
    const token = getAuthToken();
    const fallbackUser = getStoredAuthUser();
    if (!token) {
      setUser(null);
      setStatus("unauthenticated");
      return;
    }
    if (fallbackUser) {
      setUser(fallbackUser);
      setStatus("authenticated");
    }
    try {
      const me = await fetchAuthMe(token);
      persistAuthSession(token, me);
      setUser(me);
      setStatus("authenticated");
    } catch {
      clearAuthSession();
      setUser(null);
      setStatus("unauthenticated");
    }
  }

  useEffect(() => {
    const token = getAuthToken();
    if (!token) return;
    let active = true;
    async function verify() {
      try {
        const me = await fetchAuthMe(token);
        if (!active) return;
        persistAuthSession(token, me);
        setUser(me);
        setStatus("authenticated");
      } catch {
        if (!active) return;
        clearAuthSession();
        setUser(null);
        setStatus("unauthenticated");
      }
    }
    void verify();
    return () => {
      active = false;
    };
  }, []);

  async function login(email: string, password: string) {
    let response: Response;
    try {
      response = await fetch(buildApiUrl("/api/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
    } catch {
      throw new Error("Auth service is unavailable. Please try again in a moment.");
    }

    const data = (await response.json()) as { message?: string; token?: string; user?: AuthUser };
    if (!response.ok || !data.token || !data.user) {
      throw new Error(data.message ?? "Invalid credentials.");
    }

    persistAuthSession(data.token, data.user);
    setUser(data.user);
    setStatus("authenticated");
    return data.user;
  }

  async function logout() {
    const token = getAuthToken();
    if (token) {
      await fetch(buildApiUrl("/api/auth/logout"), {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => undefined);
    }
    clearAuthSession();
    setUser(null);
    setStatus("unauthenticated");
  }

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, login, logout, refresh }),
    [user, status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthSessionProvider.");
  }
  return context;
}
