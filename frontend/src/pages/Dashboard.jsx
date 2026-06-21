import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Car, Bike, Shirt, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, signOut } = useContext(AuthContext);

  const modules = [
    { name: 'Carros', icon: <Car size={32} />, path: '/cars', color: 'bg-slate-800' },
    { name: 'Motos', icon: <Bike size={32} />, path: '/motorcycles', color: 'bg-slate-800' },
    { name: 'Roupas', icon: <Shirt size={32} />, path: '/clothing', color: 'bg-slate-800' },
    ...(user?.role === 'admin' ? [{ name: 'Usuários', icon: <Users size={32} />, path: '/users', color: 'bg-luxury-accent' }] : [])
  ];

  return (
    <div className="min-h-screen bg-luxury-dark text-luxury-light p-8">
      <header className="flex justify-between items-center mb-12 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-light tracking-widest text-luxury-gold">AURA</h1>
          <p className="text-sm text-gray-400 mt-1">Bem-vindo, {user?.name}</p>
        </div>
        <button 
          onClick={signOut}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <LogOut size={18} />
          <span>Sair</span>
        </button>
      </header>

      <main>
        <h2 className="text-xl mb-6 text-gray-300 font-light">Selecione o módulo:</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((mod) => (
            <Link 
              key={mod.name} 
              to={mod.path}
              className={`${mod.color} p-8 rounded-xl border border-slate-700 hover:border-luxury-gold transition-all hover:-translate-y-1 flex flex-col items-center justify-center gap-4 group cursor-pointer shadow-lg`}
            >
              <div className="text-luxury-gold group-hover:scale-110 transition-transform">
                {mod.icon}
              </div>
              <span className="text-lg font-medium">{mod.name}</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
