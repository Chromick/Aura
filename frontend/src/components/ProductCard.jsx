import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { resolveImageUrl } from '../utils/images';

export default function ProductCard({
  badge,
  title,
  subtitle,
  description,
  edition,
  unitsTotal,
  price,
  imageUrl,
  onBuy,
  buyLabel = 'Reservar peça',
}) {
  const [imageError, setImageError] = useState(false);
  const src = resolveImageUrl(imageUrl);

  return (
    <article className="aura-panel overflow-hidden flex flex-col hover:border-aura-gold/50 transition-all hover:-translate-y-1 hover:shadow-gold-lg group">
      <div className="relative h-52 bg-aura-charcoal border-b border-aura-gold/10 overflow-hidden">
        {src && !imageError ? (
          <img
            src={src}
            alt={title}
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-aura-charcoal via-aura-carbon to-aura-black">
            <span className="text-aura-gold/30 text-4xl">✦</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-aura-black/80 via-transparent to-transparent pointer-events-none" />
        {edition && (
          <span className="absolute top-4 right-4 px-3 py-1 bg-aura-black/80 border border-aura-gold/40 text-aura-gold text-[10px] tracking-[0.2em] uppercase rounded-full backdrop-blur-sm">
            {edition}
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        {badge && (
          <span className="self-start px-3 py-1 mb-4 bg-aura-charcoal border border-aura-gold/20 text-aura-gold-light text-[10px] rounded-full font-medium tracking-[0.25em] uppercase">
            {badge}
          </span>
        )}
        <h3 className="text-xl font-display font-medium text-aura-light mb-1 tracking-wide">{title}</h3>
        {subtitle && <p className="text-aura-muted text-sm mb-3">{subtitle}</p>}
        {unitsTotal && (
          <p className="text-[11px] tracking-[0.2em] uppercase text-aura-gold-dark mb-3">
            Apenas {unitsTotal} unidades no mundo
          </p>
        )}
        {description && <p className="text-aura-muted/90 text-sm mb-4 flex-1 leading-relaxed">{description}</p>}

        <div className="mt-auto pt-4 border-t border-aura-gold/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="text-2xl aura-gold-text font-display font-semibold">{formatCurrency(price)}</span>
          <button type="button" onClick={onBuy} className="aura-btn text-sm">
            <ShoppingBag size={18} />
            {buyLabel}
          </button>
        </div>
      </div>
    </article>
  );
}
