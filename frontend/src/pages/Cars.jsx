import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useContext(CartContext);

  useEffect(() => {
    api
      .get('/cars')
      .then((response) => setCars(response.data))
      .catch(() => toast.error('Erro ao carregar coleção'))
      .finally(() => setLoading(false));
  }, []);

  const handleBuy = (car) => {
    addItem({
      id: car._id,
      type: 'car',
      name: `${car.brand} ${car.model}`,
      subtitle: `Edição ${car.edition}${car.isArmored ? ' • Blindado' : ''}`,
      edition: car.edition,
      price: car.price,
      imageUrl: car.imageUrl,
    });
  };

  if (loading) {
    return (
      <Layout title="Automotive Exclusives" subtitle="Carregando edições limitadas...">
        <div className="text-center py-20 aura-gold-text font-display tracking-widest">Carregando...</div>
      </Layout>
    );
  }

  return (
    <Layout
      title="Automotive Exclusives"
      subtitle="Dez hypercars e coachbuilds numerados. Cada unidade é verificada pela curadoria AURA e acompanhada de certificado de autenticidade."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cars.map((car) => (
          <ProductCard
            key={car._id}
            badge={car.brand}
            title={car.model}
            subtitle={`${car.year}${car.isArmored ? ' • Blindado' : ''}`}
            edition={car.edition}
            unitsTotal={car.unitsTotal}
            description={car.description}
            price={car.price}
            imageUrl={car.imageUrl}
            onBuy={() => handleBuy(car)}
            buyLabel="Reservar unidade"
          />
        ))}
      </div>
    </Layout>
  );
}
