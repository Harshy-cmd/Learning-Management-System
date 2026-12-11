import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api, { setAuthToken } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('learnsphere-user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('learnsphere-token') || '');

  useEffect(() => {
    setAuthToken(token);

    if (token) {
      localStorage.setItem('learnsphere-token', token);
      api
        .get('/auth/me')
        .then((response) => {
          const nextUser = response.data.user;
          setUser(nextUser);
          localStorage.setItem('learnsphere-user', JSON.stringify(nextUser));
        })
        .catch(() => {
          localStorage.removeItem('learnsphere-token');
          localStorage.removeItem('learnsphere-user');
          setUser(null);
          setToken('');
        });
    } else {
      localStorage.removeItem('learnsphere-token');
      localStorage.removeItem('learnsphere-user');
      setUser(null);
    }
  }, [token]);

  const applySession = useCallback((nextToken, nextUser) => {
    setAuthToken(nextToken);
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem('learnsphere-token', nextToken);
    localStorage.setItem('learnsphere-user', JSON.stringify(nextUser));
    return nextUser;
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const response = await api.post('/auth/login', { email, password });
    return applySession(response.data.token, response.data.user);
  }, [applySession]);

  const adminLogin = useCallback(async ({ email, password }) => {
    const response = await api.post('/auth/admin/login', { email, password });
    return applySession(response.data.token, response.data.user);
  }, [applySession]);

  const register = useCallback(async ({ name, email, password, role = 'student' }) => {
    const response = await api.post('/auth/register', { name, email, password, role });
    return applySession(response.data.token, response.data.user);
  }, [applySession]);

  const updateUser = useCallback((nextUser) => {
    setUser(nextUser);
    if (nextUser) {
      localStorage.setItem('learnsphere-user', JSON.stringify(nextUser));
    } else {
      localStorage.removeItem('learnsphere-user');
    }
  }, []);

  const logout = useCallback(() => {
    if (token) {
      api.post('/auth/logout').catch(() => {});
    }
    setAuthToken('');
    setToken('');
    setUser(null);
    localStorage.removeItem('learnsphere-token');
    localStorage.removeItem('learnsphere-user');
  }, [token]);

  const value = useMemo(
    () => ({ user, token, login, adminLogin, register, updateUser, logout }),
    [user, token, login, adminLogin, register, updateUser, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
