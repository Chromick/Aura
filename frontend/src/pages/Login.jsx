import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn, signed } = useContext(AuthContext);
  const navigate = useNavigate();

  if (signed) {
    return <Navigate to="/dashboard" />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await signIn({ email, password });
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-luxury-dark text-luxury-light">
      <div className="w-full max-w-md p-8 bg-slate-900 rounded-xl shadow-2xl border border-luxury-gold/20">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-light tracking-widest text-luxury-gold mb-2">AURA</h1>
          <p className="text-sm text-gray-400">Luxury Catalog Portal</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">E-mail</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-colors"
              placeholder="admin@aura.com"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold transition-colors"
              placeholder="••••••••"
              required 
            />
          </div>
          <button 
            type="submit"
            className="w-full py-3 bg-luxury-gold text-luxury-dark font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
          >
            ENTRAR
          </button>
        </form>
      </div>
    </div>
  );
}
