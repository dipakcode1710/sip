import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('lunchhome_user');
    return raw ? JSON.parse(raw) : null;
  });

  const login = (token, currentUser) => {
    localStorage.setItem('lunchhome_token', token);
    localStorage.setItem('lunchhome_user', JSON.stringify(currentUser));
    setUser(currentUser);
  };

  const logout = () => {
    localStorage.removeItem('lunchhome_token');
    localStorage.removeItem('lunchhome_user');
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
