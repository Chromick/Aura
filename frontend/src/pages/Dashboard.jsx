import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import AuraLogo from '../components/AuraLogo';
import { Car, Bike, Shirt, Crown } from 'lucide-react';

const categories = [
  {
    name: 'Automotive Exclusives',
    description: 'Hypercars e coachbuilds numerados. Unidades raras reservadas a membros AURA.',
    path: '/cars',
    icon: Car,
    count: '10 edições',
  },
  {
    name: 'Two-Wheel Collectibles',
    description: 'Motos de série limitada, homologadas para colecionadores exigentes.',
    path: '/motorcycles',
    icon: Bike,
    count: '10 edições',
  },
  {
    name: 'Apparel Vault',
    description: 'Peças de grife em lotes numerados. O que poucos terão.',
    path: '/clothing',
    icon: Shirt,
    count: '10 peças',
  },
];

export default function Dashboard() {
  return (
    <Layout>
      <section className="relative overflow-hidden aura-panel p-8 sm:p-14 mb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-aura-gold/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-aura-gold/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-2 text-aura-gold mb-5">
              <Crown size={16} />
              <span className="aura-tagline">Edições limitadas • Poucas unidades</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-medium tracking-[0.15em] text-aura-light mb-5 leading-tight">
              O luxo que <span className="aura-gold-text">poucos possuem</span>
            </h1>
            <p className="text-aura-muted text-base sm:text-lg leading-relaxed max-w-xl">
              AURA cura carros, motos e peças de moda em lotes exclusivos com numeração
              verificada. Cada item é raro, documentado e disponível somente enquanto houver unidade.
            </p>
          </div>
          <div className="hidden lg:flex justify-center">
            <AuraLogo size="xl" showTagline />
          </div>
        </div>
      </section>

      <div>
        <div className="flex items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-lg font-display tracking-[0.2em] uppercase text-aura-light">Coleções</h2>
            <p className="text-sm text-aura-muted mt-1">30 itens limitados disponíveis agora</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map(({ name, description, path, icon: Icon, count }) => (
            <Link
              key={path}
              to={path}
              className="group aura-panel p-8 hover:border-aura-gold/50 transition-all hover:-translate-y-1 hover:shadow-gold-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="text-aura-gold group-hover:scale-110 transition-transform">
                  <Icon size={32} strokeWidth={1.25} />
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-aura-gold-dark border border-aura-gold/20 px-3 py-1 rounded-full">
                  {count}
                </span>
              </div>
              <h3 className="text-lg font-display tracking-wider text-aura-light mb-3">{name}</h3>
              <p className="text-aura-muted text-sm leading-relaxed mb-6">{description}</p>
              <span className="text-aura-gold text-xs tracking-[0.25em] uppercase group-hover:text-aura-gold-light transition-colors">
                Ver coleção →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
