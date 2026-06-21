import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';
import AuraLogo from '../components/AuraLogo';
import { KeyRound } from 'lucide-react';

const DEMO_EMAIL = 'admin@aura.com';
const DEMO_PASSWORD = 'admin123';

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

  const fillDemoCredentials = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md aura-panel p-8 sm:p-10">
        <div className="mb-8">
          <AuraLogo size="lg" showTagline className="mx-auto" />
          <p className="text-center text-sm text-aura-muted mt-6 leading-relaxed">
            Acesso exclusivo ao catálogo de edições limitadas que poucos possuem.
          </p>
        </div>

        <div className="mb-6 p-4 rounded-xl border border-aura-gold/25 bg-aura-gold/5">
          <div className="flex items-center gap-2 text-aura-gold mb-3">
            <KeyRound size={16} />
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
              Acesso para avaliação
            </span>
          </div>
          <p className="text-sm text-aura-light mb-1">
            <span className="text-aura-muted">E-mail:</span>{' '}
            <strong className="text-aura-gold-light">{DEMO_EMAIL}</strong>
          </p>
          <p className="text-sm text-aura-light mb-4">
            <span className="text-aura-muted">Senha:</span>{' '}
            <strong className="text-aura-gold-light">{DEMO_PASSWORD}</strong>
          </p>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="w-full py-2.5 rounded-lg border border-aura-gold/30 text-aura-gold text-xs tracking-[0.2em] uppercase hover:bg-aura-gold/10 transition-colors"
          >
            Preencher credenciais automaticamente
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] tracking-[0.25em] uppercase text-aura-muted mb-2">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="aura-input"
              placeholder={DEMO_EMAIL}
              required
            />
          </div>
          <div>
            <label className="block text-[10px] tracking-[0.25em] uppercase text-aura-muted mb-2">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="aura-input"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="aura-btn w-full mt-2 uppercase tracking-[0.2em] text-sm">
            Entrar no catálogo
          </button>
        </form>
      </div>
    </div>
  );
}
