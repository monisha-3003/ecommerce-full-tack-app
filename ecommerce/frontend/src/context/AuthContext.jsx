import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);

  const saveSession = ({ user: nextUser, token }) => {
    localStorage.setItem("user", JSON.stringify(nextUser));
    localStorage.setItem("token", token);
    setUser(nextUser);
  };

  const register = async (form) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", form);
      saveSession(data);
      toast.success("Account created successfully");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const login = async (form) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      saveSession(data);
      toast.success("Welcome back");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    toast.success("Logged out");
  };

  const updateProfile = async (form) => {
    setLoading(true);
    try {
      const { data } = await api.put("/auth/profile", form);
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
      toast.success("Profile updated");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Profile update failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const refreshProfile = async () => {
      if (!localStorage.getItem("token")) return;
      try {
        const { data } = await api.get("/auth/profile");
        localStorage.setItem("user", JSON.stringify(data));
        setUser(data);
      } catch {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setUser(null);
      }
    };

    refreshProfile();
  }, []);

  const value = useMemo(() => ({ user, loading, register, login, logout, updateProfile }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
