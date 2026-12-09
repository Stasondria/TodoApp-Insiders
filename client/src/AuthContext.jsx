import { createContext, useContext, useState } from 'react';
import { api } from './api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));

  // mode: 'login' або 'register'
  const authenticate = async (mode, email, password) => {
    const data = await api(`/auth/${mode}`, { method: 'POST', body: { email, password } });
    localStorage.setItem('token', data.token);
    setToken(data.token);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, authenticate, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
