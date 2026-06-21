import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import AuraLogo from './AuraLogo';
import { LogOut, ShoppingBag, Car, Bike, Shirt, Home } from 'lucide-react';

const navLinks = [
  { to: '/dashboard', label: 'Início', icon: Home },
  { to: '/cars', label: 'Carros', icon: Car },
  { to: '/motorcycles', label: 'Motos', icon: Bike },
  { to: '/clothing', label: 'Moda', icon: Shirt },
];

export default function Layout({ children, title, subtitle }) {
  const { user, signOut } = useContext(AuthContext);
  const { count } = useContext(CartContext);
  const location = useLocation();

  return (
    <div className="min-h-screen text-aura-light">
      <header className="sticky top-0 z-20 border-b border-aura-gold/15 bg-aura-black/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <Link to="/dashboard" className="flex items-center gap-3 shrink-0">
              <img src="/aura-logo.png" alt="AURA" className="h-12 w-auto object-contain" />
            </Link>
            <Link
              to="/cart"
              className="relative lg:hidden p-2 rounded-lg border border-aura-gold/20 hover:border-aura-gold/50 transition-colors"
              aria-label="Carrinho"
            >
              <ShoppingBag size={20} className="text-aura-gold" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-gold-shine text-aura-black text-xs font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
          </div>

          <nav className="flex flex-wrap gap-2">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs tracking-[0.15em] uppercase transition-all ${
                    active
                      ? 'bg-gold-shine text-aura-black font-semibold shadow-gold'
                      : 'bg-aura-charcoal/80 text-aura-muted border border-aura-gold/10 hover:border-aura-gold/40 hover:text-aura-light'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 justify-between lg:justify-end">
            <Link
              to="/cart"
              className="relative hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg bg-aura-charcoal border border-aura-gold/20 hover:border-aura-gold/50 transition-colors"
            >
              <ShoppingBag size={18} className="text-aura-gold" />
              <span className="text-xs tracking-[0.15em] uppercase">Reservas</span>
              {count > 0 && (
                <span className="min-w-5 h-5 px-1 rounded-full bg-gold-shine text-aura-black text-xs font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <div className="text-right hidden sm:block">
              <p className="text-sm text-aura-light font-medium">{user?.name}</p>
              <p className="text-[10px] tracking-[0.25em] uppercase text-aura-muted">Membro exclusivo</p>
            </div>
            <button
              onClick={signOut}
              className="flex items-center gap-2 px-4 py-2 bg-aura-charcoal hover:bg-aura-carbon rounded-lg border border-aura-gold/15 transition-colors"
            >
              <LogOut size={16} className="text-aura-gold" />
              <span className="text-xs tracking-wider uppercase">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {(title || subtitle) && (
          <div className="mb-10">
            {title && (
              <h1 className="text-2xl sm:text-4xl font-display font-medium tracking-[0.2em] aura-gold-text uppercase">
                {title}
              </h1>
            )}
            {subtitle && <p className="text-sm text-aura-muted mt-3 max-w-3xl leading-relaxed">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>

      <footer className="border-t border-aura-gold/10 py-6 mt-12">
        <p className="text-center aura-tagline">Est. 2026 • Luxury Automotive & Apparel</p>
      </footer>
    </div>
  );
}
