import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

import {
  getCurrentUser,
  loginUser,
  logoutUser,
  refreshSession,
  registerUser,
} from "./authService";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshAuth = async () => {
    try {
      const response = await getCurrentUser();
      setUser(response.data.user);
    } catch (error) {
      if (error.response?.status !== 401) {
        setUser(null);
        return;
      }

      try {
        await refreshSession();

        const response = await getCurrentUser();
        setUser(response.data.user);
      } catch {
        setUser(null);
      }
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await refreshAuth();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    setUser(response.data);
    return response;
  };

  const register = async (userData) => {
    return await registerUser(userData);
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
    }
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    login,
    register,
    logout,
    refreshAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
