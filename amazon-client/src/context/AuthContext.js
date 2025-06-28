import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("userName");
    if (token && name) {
      setUser({ name });
    }
  }, []);

  const login = ({ token, name }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("userName", name);
    setUser({ name });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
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

  // ВОТ ЗДЕСЬ — value, который ты передаёшь всем дочерним компонентам
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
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

// Хук для использования
export const useAuth = () => useContext(AuthContext);
