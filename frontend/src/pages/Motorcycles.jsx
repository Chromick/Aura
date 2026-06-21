import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

export default function Motorcycles() {
  const [motorcycles, setMotorcycles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useContext(CartContext);

  useEffect(() => {
    api
      .get('/motorcycles')
      .then((response) => setMotorcycles(response.data))
      .catch(() => toast.error('Erro ao carregar coleção'))
      .finally(() => setLoading(false));
  }, []);

  const handleBuy = (item) => {
    addItem({
      id: item._id,
      type: 'motorcycle',
      name: `${item.brand} ${item.model}`,
      subtitle: `Edição ${item.edition} • ${item.engineCapacity} cc`,
      edition: item.edition,
      price: item.price,
      imageUrl: item.imageUrl,
    });
  };

  if (loading) {
    return (
      <Layout title="Two-Wheel Collectibles" subtitle="Carregando edições limitadas...">
        <div className="text-center py-20 aura-gold-text font-display tracking-widest">Carregando...</div>
      </Layout>
    );
  }

  return (
    <Layout
      title="Two-Wheel Collectibles"
      subtitle="Dez motocicletas de produção limitada para colecionadores. Séries numeradas com documentação AURA."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {motorcycles.map((item) => (
          <ProductCard
            key={item._id}
            badge={item.brand}
            title={item.model}
            subtitle={`${item.engineCapacity} cc • Série numerada`}
            edition={item.edition}
            unitsTotal={item.unitsTotal}
            description={item.description}
            price={item.price}
            imageUrl={item.imageUrl}
            onBuy={() => handleBuy(item)}
            buyLabel="Reservar unidade"
          />
        ))}
      </div>
    </Layout>
  );
}
