"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  clearFrontendSession,
  deleteFrontendUser,
  getRegisteredUsers,
  loginFrontendAccount,
  registerFrontendAccount,
  restoreFrontendSession,
  updateFrontendProfile,
  updateFrontendUser,
} from "@/lib/frontendAuth";

const AuthContext = createContext({
  user: null,
  users: [],
  isAuthenticated: false,
  isAdmin: false,
  login: async () => ({ success: false, error: "Authentication unavailable." }),
  register: async () => ({ success: false, error: "Registration unavailable." }),
  updateProfile: () => ({ success: false, error: "Profile updates unavailable." }),
  updateUser: () => ({ success: false, error: "User updates unavailable." }),
  deleteUser: () => ({ success: false, error: "User deletion unavailable." }),
  logout: () => {},
  mounted: false,
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      setUser(restoreFrontendSession());
      setUsers(getRegisteredUsers());
    } catch {
      try {
        clearFrontendSession();
      } catch {
        // Storage can be unavailable in private or restricted browser contexts.
      }
    } finally {
      setMounted(true);
    }

    const handleStorage = (event) => {
      if (event.key !== "biteon-user") return;
      try {
        setUser(restoreFrontendSession());
        setUsers(getRegisteredUsers());
      } catch {
        setUser(null);
        setUsers([]);
      }
    };

    window.addEventListener("storage", handleStorage);
    /* eslint-enable react-hooks/set-state-in-effect */
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const login = async (credentials) => {
    const result = await loginFrontendAccount(credentials);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const register = async (accountDetails) => {
    const result = await registerFrontendAccount(accountDetails);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const updateProfile = (profile) => {
    if (!user) {
      return { success: false, error: "Sign in to update your profile." };
    }

    const result = updateFrontendProfile({ ...profile, userId: user.id });
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const updateUser = (changes) => {
    const result = updateFrontendUser(changes);
    if (result.success) {
      setUsers(getRegisteredUsers());
      if (user && user.id === changes.userId) {
        setUser(restoreFrontendSession());
      }
    }
    return result;
  };

  const deleteUser = (userId) => {
    const result = deleteFrontendUser({ userId });
    if (result.success) {
      setUsers(getRegisteredUsers());
      if (user && user.id === userId) {
        setUser(null);
      }
    }
    return result;
  };

  const logout = () => {
    setUser(null);
    try {
      clearFrontendSession();
    } catch {
      // The in-memory session is still cleared if browser storage is unavailable.
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "admin",
        login,
        register,
        updateProfile,
        updateUser,
        deleteUser,
        logout,
        mounted,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthProvider;
