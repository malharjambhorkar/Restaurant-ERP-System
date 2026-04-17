import { createContext, useEffect, useState } from "react";
import { api, setToken } from "../services/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      setToken(token);
      api
        .get("/auth/me")
        .then((response) => setUser(response.data.user))
        .catch(() => logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  function login(payload) {
    localStorage.setItem("token", payload.token);
    setToken(payload.token);
    setTokenState(payload.token);
    setUser(payload.user);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setTokenState(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
