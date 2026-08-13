import { useState, useEffect, useCallback } from "react";
import { authApi } from "../api/authApi";
import { AuthContext } from "./authContext.js";

/**
 * Wraps the whole app. On first load it asks the backend "am I logged in?"
 * via GET /api/auth/me (the cookie, if any, is sent automatically).
 * Every page can then read { user, login, register, logout } via useAuth().
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    authApi
      .getMe()
      .then((data) => {
        if (isMounted) setUser(data?.user ?? data ?? null);
      })    
      .catch(() => {
        if (isMounted) setUser(null);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const data = await authApi.login(credentials);
    const loggedInUser = data?.user ?? data ?? null;
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

const register = useCallback(async (details) => {
  const data = await authApi.register(details);
  const registeredUser = data?.user ?? data ?? null;
  setUser(registeredUser);
  return registeredUser;
}, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      // Clear local state even if the request fails, so the UI never
      // gets stuck showing a "logged in" state the user can't escape.
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
