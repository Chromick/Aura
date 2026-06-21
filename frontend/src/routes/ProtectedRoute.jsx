import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProtectedRoute({ children, requireAdmin }) {
  const { signed, loading, user } = useContext(AuthContext);

  if (loading) {
    return <div className="min-h-screen bg-luxury-dark text-luxury-gold flex items-center justify-center">Carregando...</div>;
  }

  if (!signed) {
    return <Navigate to="/login" />;
  }

  if (requireAdmin && user?.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }

  return children;
}
