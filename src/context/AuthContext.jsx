import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 

  // Mantener sesión al recargar la página
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (email, password) => {
    email = email.toLowerCase().trim();

    let role = null;

    // CREDENCIALES admin
    if (email === "admin@byblanette.com" && password === "admin") {
      role = "admin";
    }

    // CREDENCIALES user
    if (email === "usuario@demo.com" && password === "1234") {
      role = "user";
    }

    // Si no coincide → error
    if (!role) return { success: false };

    const userData = { email, role };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));

    return { success: true, role };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
