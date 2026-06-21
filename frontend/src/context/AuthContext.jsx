import { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadedUser = localStorage.getItem('@Aura:user');
    const loadedToken = localStorage.getItem('@Aura:token');

    if (loadedUser && loadedToken) {
      setUser(JSON.parse(loadedUser));
    }
    setLoading(false);
  }, []);

  const signIn = async ({ email, password }) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user: userData } = response.data;

      localStorage.setItem('@Aura:token', token);
      localStorage.setItem('@Aura:user', JSON.stringify(userData));

      setUser(userData);
      toast.success('Bem-vindo de volta!');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao realizar login');
      return false;
    }
  };

  const signOut = () => {
    localStorage.removeItem('@Aura:token');
    localStorage.removeItem('@Aura:user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signed: !!user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
