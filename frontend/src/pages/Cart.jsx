import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Layout from '../components/Layout';
import { formatCurrency } from '../utils/format';
import { resolveImageUrl } from '../utils/images';
import { Trash2, ShoppingBag, ArrowRight, Crown } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Cart() {
  const { items, removeItem, clearCart, total } = useContext(CartContext);

  const handleCheckout = () => {
    if (items.length === 0) return;
    toast.success('Reserva confirmada! Concierge AURA entrará em contato para finalizar.');
    clearCart();
  };

  return (
    <Layout
      title="Suas Reservas"
      subtitle="Itens de edição limitada selecionados. A confirmação final é feita pelo concierge exclusivo AURA."
    >
      {items.length === 0 ? (
        <div className="text-center py-20 aura-panel border-dashed">
          <ShoppingBag size={48} className="mx-auto text-aura-gold/40 mb-4" />
          <p className="text-aura-muted mb-6">Nenhuma reserva ativa no momento.</p>
          <Link to="/dashboard" className="aura-btn">
            Explorar coleções
            <ArrowRight size={18} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.type}-${item.id}`}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 aura-panel"
              >
                {item.imageUrl && (
                  <img
                    src={resolveImageUrl(item.imageUrl)}
                    alt={item.name}
                    className="w-full sm:w-24 h-24 rounded-lg object-cover border border-aura-gold/20 shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown size={14} className="text-aura-gold" />
                    <p className="text-[10px] tracking-[0.25em] uppercase text-aura-gold-dark">{item.type}</p>
                  </div>
                  <h3 className="text-lg font-display text-aura-light tracking-wide">{item.name}</h3>
                  {item.subtitle && <p className="text-sm text-aura-muted mt-1">{item.subtitle}</p>}
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-lg aura-gold-text font-display font-semibold">{formatCurrency(item.price)}</span>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.type)}
                    className="p-2 text-aura-muted hover:text-red-400 transition-colors"
                    aria-label="Remover reserva"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="aura-panel p-6 h-fit sticky top-28 border-aura-gold/30">
            <h2 className="text-lg font-display tracking-wider text-aura-light mb-4">Resumo</h2>
            <div className="flex justify-between text-aura-muted text-sm mb-2">
              <span>Peças reservadas</span>
              <span>{items.length}</span>
            </div>
            <div className="flex justify-between text-xl font-display pt-4 border-t border-aura-gold/10 mb-6">
              <span className="text-aura-light">Total</span>
              <span className="aura-gold-text font-semibold">{formatCurrency(total)}</span>
            </div>
            <button type="button" onClick={handleCheckout} className="aura-btn w-full mb-3 uppercase tracking-[0.15em] text-sm">
              Confirmar reserva
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="w-full py-3 text-aura-muted hover:text-aura-light transition-colors text-xs tracking-[0.15em] uppercase"
            >
              Limpar reservas
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
