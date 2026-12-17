import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const SESSION_KEY = 'smartagro.session';
const USERS_KEY = 'smartagro.users';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)) || null; } catch { return null; }
  });
  const login = ({ email, role = 'Farmer' }) => {
    const nextUser = { name: role === 'Admin' ? 'SmartAgro Admin' : 'Farmer', email, role };
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  };
  const register = ({ name, email }) => {
    const nextUser = { name, email, role: 'Farmer' };
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    localStorage.setItem(USERS_KEY, JSON.stringify([...users.filter((item) => item.email !== email), { ...nextUser, farms: 0, status: 'Active' }]));
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  };
  const logout = () => { localStorage.removeItem(SESSION_KEY); setUser(null); };
  const value = useMemo(() => ({ user, login, register, logout, isAuthenticated: Boolean(user) }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
