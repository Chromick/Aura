import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Plus, ArrowLeft, Pencil, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const emptyForm = { name: '', countryOfOrigin: '', style: '', headDesigner: '' };

const inputClass =
  'w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-luxury-gold text-white';

export default function Clothing() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState(emptyForm);

  const fetchBrands = async () => {
    try {
      const response = await api.get('/clothing-brands');
      setBrands(response.data);
    } catch {
      toast.error('Erro ao buscar marcas de roupa');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/clothing-brands/${id}`);
      toast.success('Marca removida do catálogo');
      if (editingId === id) resetForm();
      fetchBrands();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao remover marca');
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData({
      name: item.name,
      countryOfOrigin: item.countryOfOrigin,
      style: item.style,
      headDesigner: item.headDesigner || '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      countryOfOrigin: formData.countryOfOrigin,
      style: formData.style,
      headDesigner: formData.headDesigner || undefined,
    };

    try {
      if (editingId) {
        await api.put(`/clothing-brands/${editingId}`, payload);
        toast.success('Marca atualizada');
      } else {
        await api.post('/clothing-brands', payload);
        toast.success('Marca adicionada ao catálogo');
      }
      resetForm();
      fetchBrands();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao salvar marca');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-dark text-luxury-gold p-8 flex items-center justify-center">
        Carregando...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-dark text-luxury-light p-4 sm:p-8">
      <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <ArrowLeft size={24} className="text-luxury-gold" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-light tracking-widest text-luxury-gold">
              Marcas de Roupa
            </h1>
            <p className="text-sm text-gray-400 mt-1">Gerencie marcas de moda de luxo</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {user?.role === 'admin' && (
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-fit">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-medium text-luxury-gold flex items-center gap-2">
                {editingId ? <Pencil size={20} /> : <Plus size={20} />}
                {editingId ? 'Editar Marca' : 'Nova Marca'}
              </h2>
              {editingId && (
                <button type="button" onClick={resetForm} className="text-gray-400 hover:text-white">
                  <X size={20} />
                </button>
              )}
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Nome (Ex: Gucci)"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="País de origem"
                required
                value={formData.countryOfOrigin}
                onChange={(e) => setFormData({ ...formData, countryOfOrigin: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Estilo (Ex: Alta costura)"
                required
                value={formData.style}
                onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Designer principal (opcional)"
                value={formData.headDesigner}
                onChange={(e) => setFormData({ ...formData, headDesigner: e.target.value })}
                className={inputClass}
              />
              <button
                type="submit"
                className="w-full py-3 mt-4 bg-luxury-gold text-luxury-dark font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
              >
                {editingId ? 'Salvar Alterações' : 'Cadastrar'}
              </button>
            </form>
          </div>
        )}

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${user?.role === 'admin' ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          {brands.map((item) => (
            <div
              key={item._id}
              className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-between group hover:border-luxury-gold transition-colors"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-slate-900 text-luxury-gold text-xs rounded-full font-medium tracking-wider uppercase">
                    {item.countryOfOrigin}
                  </span>
                  {user?.role === 'admin' && (
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(item)} className="text-gray-500 hover:text-luxury-gold">
                        <Pencil size={18} />
                      </button>
                      <button onClick={() => handleDelete(item._id)} className="text-gray-500 hover:text-red-500">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </div>
                <h3 className="text-2xl font-light text-white mb-1">{item.name}</h3>
                <p className="text-gray-400 text-sm mb-1">{item.style}</p>
                {item.headDesigner && (
                  <p className="text-gray-500 text-xs">Designer: {item.headDesigner}</p>
                )}
              </div>
            </div>
          ))}
          {brands.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">
              Nenhuma marca no catálogo ainda.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
