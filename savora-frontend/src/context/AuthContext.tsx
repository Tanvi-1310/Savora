import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { isAxiosError } from "axios";

import { AuthContext, type AuthContextValue } from "./authContextObject";
import {
  AUTH_TOKEN_KEY,
  AUTH_UNAUTHORIZED_EVENT,
  AUTH_USER_KEY,
} from "../services/api";
import {
  getCurrentUser,
  login as loginRequest,
  register as registerRequest,
} from "../services/authServices";
import type { LoginRequest, RegisterRequest, User } from "../types/auth";

function isValidUser(value: unknown): value is User {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "number" &&
    typeof candidate.name === "string" &&
    typeof candidate.email === "string" &&
    (candidate.role === "admin" ||
      candidate.role === "customer" ||
      candidate.role === "kitchen")
  );
}

function isTokenExpired(token: string): boolean {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return true;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    );
    const decoded = JSON.parse(atob(padded)) as { exp?: unknown };
    if (typeof decoded.exp !== "number") return false;
    return decoded.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

function readStoredSession(): { token: string | null; user: User | null } {
  try {
    const storedToken = localStorage.getItem(AUTH_TOKEN_KEY);
    const storedUserRaw = localStorage.getItem(AUTH_USER_KEY);

    if (!storedToken || !storedUserRaw || isTokenExpired(storedToken)) {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
      return { token: null, user: null };
    }

    const parsedUser: unknown = JSON.parse(storedUserRaw);
    if (!isValidUser(parsedUser)) {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
      return { token: null, user: null };
    }

    return { token: storedToken, user: parsedUser };
  } catch {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [initialSession] = useState(readStoredSession);
  const [token, setToken] = useState<string | null>(initialSession.token);
  const [user, setUser] = useState<User | null>(initialSession.user);
  const [isLoading, setIsLoading] = useState<boolean>(
    Boolean(initialSession.token)
  );

  const clearSession = useCallback(() => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    let active = true;

    const verifyStoredSession = async () => {
      if (!initialSession.token) {
        setIsLoading(false);
        return;
      }

      try {
        const verifiedUser = await getCurrentUser();
        if (!active) return;
        if (isValidUser(verifiedUser)) {
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(verifiedUser));
          setUser(verifiedUser);
        } else {
          clearSession();
        }
      } catch (err) {
        if (!active) return;
        if (
          isAxiosError(err) &&
          err.response &&
          (err.response.status === 401 || err.response.status === 404)
        ) {
          clearSession();
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    void verifyStoredSession();

    return () => {
      active = false;
    };
  }, [clearSession, initialSession.token]);

  useEffect(() => {
    const handleUnauthorized = () => {
      clearSession();
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === AUTH_TOKEN_KEY || event.key === AUTH_USER_KEY) {
        const refreshed = readStoredSession();
        setToken(refreshed.token);
        setUser(refreshed.user);
      }
    };

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [clearSession]);

  const login = useCallback(async (credentials: LoginRequest): Promise<User> => {
    const data = await loginRequest(credentials);
    localStorage.setItem(AUTH_TOKEN_KEY, data.access_token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
    setToken(data.access_token);
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(
    async (payload: RegisterRequest): Promise<User> => {
      const data = await registerRequest(payload);
      localStorage.setItem(AUTH_TOKEN_KEY, data.access_token);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
      setToken(data.access_token);
      setUser(data.user);
      return data.user;
    },
    []
  );

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, token, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
