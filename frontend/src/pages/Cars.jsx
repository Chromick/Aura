import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Plus, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    model: '', brand: '', year: '', price: '', isArmored: false
  });

  const fetchCars = async () => {
    try {
      const response = await api.get('/cars');
      setCars(response.data);
    } catch (error) {
      toast.error('Erro ao buscar carros');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/cars/${id}`);
      toast.success('Carro removido do catálogo');
      fetchCars();
    } catch (error) {
      toast.error('Erro ao remover (Apenas Admin)');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/cars', {
        ...formData,
        year: parseInt(formData.year),
        price: parseFloat(formData.price)
      });
      toast.success('Carro adicionado ao catálogo');
      setFormData({ model: '', brand: '', year: '', price: '', isArmored: false });
      fetchCars();
    } catch (error) {
      toast.error('Erro ao adicionar. Você é Admin?');
    }
  };

  if (loading) return <div className="min-h-screen bg-luxury-dark text-luxury-gold p-8">Carregando...</div>;

  return (
    <div className="min-h-screen bg-luxury-dark text-luxury-light p-8">
      <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <ArrowLeft size={24} className="text-luxury-gold" />
          </Link>
          <div>
            <h1 className="text-3xl font-light tracking-widest text-luxury-gold">Catálogo de Carros</h1>
            <p className="text-sm text-gray-400 mt-1">Gerencie a frota de luxo</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulário de Adição (Apenas visualmente para Admins ou tenta logar erro) */}
        {user?.role === 'admin' && (
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-fit">
            <h2 className="text-xl font-medium mb-6 text-luxury-gold flex items-center gap-2">
              <Plus size={20} /> Novo Veículo
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Marca (Ex: Porsche)" required
                value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-luxury-gold text-white"
              />
              <input type="text" placeholder="Modelo (Ex: 911 Carrera)" required
                value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-luxury-gold text-white"
              />
              <div className="flex gap-4">
                <input type="number" placeholder="Ano" required
                  value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})}
                  className="w-1/2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-luxury-gold text-white"
                />
                <input type="number" placeholder="Preço (R$)" required
                  value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})}
                  className="w-1/2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-luxury-gold text-white"
                />
              </div>
              <label className="flex items-center gap-2 text-gray-300">
                <input type="checkbox" checked={formData.isArmored} onChange={e => setFormData({...formData, isArmored: e.target.checked})} className="accent-luxury-gold w-4 h-4" />
                Veículo Blindado
              </label>
              <button type="submit" className="w-full py-3 mt-4 bg-luxury-gold text-luxury-dark font-semibold rounded-lg hover:bg-yellow-500 transition-colors">
                Cadastrar
              </button>
            </form>
          </div>
        )}

        {/* Lista de Carros */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cars.map(car => (
            <div key={car._id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-between group hover:border-luxury-gold transition-colors">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-slate-900 text-luxury-gold text-xs rounded-full font-medium tracking-wider uppercase">
                    {car.brand}
                  </span>
                  {user?.role === 'admin' && (
                    <button onClick={() => handleDelete(car._id)} className="text-gray-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
                <h3 className="text-2xl font-light text-white mb-1">{car.model}</h3>
                <p className="text-gray-400 text-sm mb-4">Ano {car.year} {car.isArmored && '• Blindado'}</p>
              </div>
              <div className="text-xl text-luxury-gold font-medium">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(car.price)}
              </div>
            </div>
          ))}
          {cars.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">
              Nenhum carro de luxo no catálogo ainda.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
