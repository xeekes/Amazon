import { createContext, useContext, useEffect, useState } from "react";
import axios from "../api/axios";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  // Загружаем пользователя при наличии токена
useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    axios.get("/user/account", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => setUser(res.data))
    .catch(() => {
      localStorage.removeItem("token");
      setUser(null);
    });
  }
}, []);


  // Логин: сохраняем токен и загружаем данные пользователя
  const login = async ({ token }) => {
    localStorage.setItem("token", token);
    try {
      const res = await axios.get("/user/account");
      setUser(res.data);
    } catch {
      setUser(null);
      localStorage.removeItem("token");
    }
  };

  // Логаут: очищаем всё
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  // Управление модалкой
  const openLogin = () => {
    setAuthMode("login");
    setAuthOpen(true);
  };

  const openRegister = () => {
    setAuthMode("register");
    setAuthOpen(true);
  };

  const closeAuth = () => setAuthOpen(false);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        setUser,
        logout,
        authOpen,
        authMode,
        openLogin,
        openRegister,
        closeAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
