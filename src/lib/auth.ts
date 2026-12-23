import { useEffect, useState } from "react";
import type { User } from "./api";

const AUTH_EVENT = "mda-auth-change";

export function isAdminRole(role?: string | null): boolean {
  if (!role) return false;
  const normalized = role.toLowerCase();
  return (
    normalized === "super admin" ||
    normalized === "admin" ||
    normalized === "customer service" ||
    normalized.includes("admin")
  );
}

export function isCustomerRole(role?: string | null): boolean {
  return role === "jamaah";
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token") || sessionStorage.getItem("token");
}

export function getAuthUser(): User | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("user") || sessionStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function setAuthSession(user: User, token: string, remember = false): void {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");

  const storage = remember ? localStorage : sessionStorage;
  storage.setItem("token", token);
  storage.setItem("user", JSON.stringify(user));

  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function clearAuthSession(): void {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");

  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function useAuthSession() {
  const [user, setUser] = useState<User | null>(() => getAuthUser());
  const [token, setToken] = useState<string | null>(() => getAuthToken());

  useEffect(() => {
    const sync = () => {
      setUser(getAuthUser());
      setToken(getAuthToken());
    };

    window.addEventListener(AUTH_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(AUTH_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isCustomer: Boolean(token && user && isCustomerRole(user.role)),
    isAdmin: Boolean(token && user && isAdminRole(user.role)),
    logout: clearAuthSession,
  };
}
