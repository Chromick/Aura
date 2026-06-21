import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

export default function Clothing() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useContext(CartContext);

  useEffect(() => {
    api
      .get('/clothing-brands')
      .then((response) => setBrands(response.data))
      .catch(() => toast.error('Erro ao carregar coleção'))
      .finally(() => setLoading(false));
  }, []);

  const handleBuy = (item) => {
    addItem({
      id: item._id,
      type: 'clothing',
      name: item.name,
      subtitle: `${item.style} • Edição ${item.edition}`,
      edition: item.edition,
      price: item.price,
      imageUrl: item.imageUrl,
    });
  };

  if (loading) {
    return (
      <Layout title="Apparel Vault" subtitle="Carregando peças limitadas...">
        <div className="text-center py-20 aura-gold-text font-display tracking-widest">Carregando...</div>
      </Layout>
    );
  }

  return (
    <Layout
      title="Apparel Vault"
      subtitle="Dez peças de grife em lotes numerados. Moda de luxo para quem busca exclusividade absoluta."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {brands.map((item) => (
          <ProductCard
            key={item._id}
            badge={item.style}
            title={item.name}
            subtitle={`${item.countryOfOrigin}${item.headDesigner ? ` • ${item.headDesigner}` : ''}`}
            edition={item.edition}
            unitsTotal={item.unitsTotal}
            description={item.description}
            price={item.price}
            imageUrl={item.imageUrl}
            onBuy={() => handleBuy(item)}
            buyLabel="Reservar peça"
          />
        ))}
      </div>
    </Layout>
  );
}
