import { useState, useEffect } from 'react';
import api from '../services/api';
import { Trash2, Plus, ArrowLeft, Pencil, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const emptyCreateForm = { name: '', email: '', password: '', role: 'user' };
const emptyEditForm = { name: '', role: 'user' };

const inputClass =
  'w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-luxury-gold text-white';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [createForm, setCreateForm] = useState(emptyCreateForm);
  const [editForm, setEditForm] = useState(emptyEditForm);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao buscar usuários');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const resetEdit = () => {
    setEditingId(null);
    setEditForm(emptyEditForm);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/users/${id}`);
      toast.success('Usuário removido');
      if (editingId === id) resetEdit();
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao remover usuário');
    }
  };

  const handleEdit = (userItem) => {
    setEditingId(userItem.id);
    setEditForm({ name: userItem.name, role: userItem.role });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', createForm);
      toast.success('Usuário criado com sucesso');
      setCreateForm(emptyCreateForm);
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao criar usuário');
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${editingId}`, editForm);
      toast.success('Usuário atualizado');
      resetEdit();
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao atualizar usuário');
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
              Usuários
            </h1>
            <p className="text-sm text-gray-400 mt-1">Gerencie contas do sistema</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h2 className="text-xl font-medium mb-6 text-luxury-gold flex items-center gap-2">
              <Plus size={20} /> Novo Usuário
            </h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                type="text"
                placeholder="Nome"
                required
                value={createForm.name}
                onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                className={inputClass}
              />
              <input
                type="email"
                placeholder="E-mail"
                required
                value={createForm.email}
                onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                className={inputClass}
              />
              <input
                type="password"
                placeholder="Senha"
                required
                value={createForm.password}
                onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                className={inputClass}
              />
              <select
                value={createForm.role}
                onChange={(e) => setCreateForm({ ...createForm, role: e.target.value })}
                className={inputClass}
              >
                <option value="user">Usuário</option>
                <option value="admin">Administrador</option>
              </select>
              <button
                type="submit"
                className="w-full py-3 bg-luxury-gold text-luxury-dark font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
              >
                Cadastrar
              </button>
            </form>
          </div>

          {editingId && (
            <div className="bg-slate-900 p-6 rounded-xl border border-luxury-gold/30">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-medium text-luxury-gold flex items-center gap-2">
                  <Pencil size={20} /> Editar Usuário
                </h2>
                <button type="button" onClick={resetEdit} className="text-gray-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleUpdate} className="space-y-4">
                <input
                  type="text"
                  placeholder="Nome"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className={inputClass}
                />
                <select
                  value={editForm.role}
                  onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                  className={inputClass}
                >
                  <option value="user">Usuário</option>
                  <option value="admin">Administrador</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-3 bg-luxury-gold text-luxury-dark font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
                >
                  Salvar Alterações
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-4">
          {users.map((userItem) => (
            <div
              key={userItem.id}
              className="bg-slate-800 p-5 rounded-xl border border-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 group hover:border-luxury-gold transition-colors"
            >
              <div>
                <h3 className="text-lg font-medium text-white">{userItem.name}</h3>
                <p className="text-gray-400 text-sm">{userItem.email}</p>
                <span
                  className={`inline-block mt-2 px-3 py-1 text-xs rounded-full ${
                    userItem.role === 'admin'
                      ? 'bg-luxury-accent/20 text-luxury-gold'
                      : 'bg-slate-900 text-gray-400'
                  }`}
                >
                  {userItem.role === 'admin' ? 'Administrador' : 'Usuário'}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(userItem)}
                  className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
                  aria-label="Editar usuário"
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => handleDelete(userItem.id)}
                  className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                  aria-label="Remover usuário"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          {users.length === 0 && (
            <div className="text-center py-12 text-gray-500">Nenhum usuário cadastrado.</div>
          )}
        </div>
      </div>
    </div>
  );
}
