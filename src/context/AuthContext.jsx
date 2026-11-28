import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const USERS_KEY = "pm_users";
const SESSION_KEY = "pm_session";

const read = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
};

// Seed a demo account so login works on first run.
if (!localStorage.getItem(USERS_KEY)) {
  localStorage.setItem(
    USERS_KEY,
    JSON.stringify([{ name: "Demo Admin", email: "admin@demo.com", password: "Admin@123" }])
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION_KEY, null));

  const startSession = (u) => {
    const session = { name: u.name, email: u.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
  };

  const login = (email, password) => {
    const found = read(USERS_KEY, []).find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: "Email or password is incorrect." };
    startSession(found);
    return { ok: true };
  };

  const register = (name, email, password) => {
    const users = read(USERS_KEY, []);
    const cleanEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }
    const newUser = { name: name.trim(), email: cleanEmail, password };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    return { ok: true };
  };

 const logout = () => {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem("pm_remember");
  localStorage.removeItem("pm_last_email");
  setUser(null);
};


  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
