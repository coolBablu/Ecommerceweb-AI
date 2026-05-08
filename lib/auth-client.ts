import { buildApiUrl } from "@/lib/api-client";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
};

const TOKEN_KEY = "kiddynest_auth_token";
const USER_KEY = "kiddynest_auth_user";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getAuthToken() {
  if (!isBrowser()) return "";
  return window.localStorage.getItem(TOKEN_KEY) ?? "";
}

export function getStoredAuthUser(): AuthUser | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function persistAuthSession(token: string, user: AuthUser) {
  if (!isBrowser()) return;
  window.localStorage.setItem(TOKEN_KEY, token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  document.cookie = `auth_token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; samesite=lax`;
}

export function clearAuthSession() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
  document.cookie = "auth_token=; path=/; max-age=0; samesite=lax";
}

export async function fetchAuthMe(token: string) {
  const response = await fetch(buildApiUrl("/api/auth/me"), {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Session is invalid.");
  }
  const data = (await response.json()) as { user: AuthUser };
  return data.user;
}
