import { useEffect, useState } from "react";

export interface AuthUser {
  name: string;
  email: string;
  phone?: string;
}

const KEY = "tep_user";

export const getStoredUser = (): AuthUser | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
};

export const setStoredUser = (user: AuthUser | null) => {
  if (typeof window === "undefined") return;
  if (user) window.localStorage.setItem(KEY, JSON.stringify(user));
  else window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("tep-auth-change"));
};

export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(getStoredUser());
    setReady(true);
    const onChange = () => setUser(getStoredUser());
    window.addEventListener("tep-auth-change", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("tep-auth-change", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  return { user, ready, signIn: setStoredUser, signOut: () => setStoredUser(null) };
};