import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowUpRight, Eye, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/productsData';
import SmartImage from './SmartImage';
import { VegSymbol, SpiceLevel, SteamSwirls } from './Decorations';

export default function ProductCard({ product, onQuickView, compact = false }) {
  const { addToCart } = useCart();

  return (
    <article className="pouch-hover-card tap-scale group relative flex flex-col rounded-3xl bg-sand border border-aubergine/10 shadow-warm transition-shadow duration-300 hover:shadow-warm-lg overflow-hidden h-full">
      {/* Top visual stage */}
      <div
        className={`relative flex items-center justify-center ${
          compact ? 'h-48 sm:h-56 p-4' : 'h-60 sm:h-64 p-5'
        } bg-gradient-to-b from-sand via-sand to-sand-dark/55 overflow-hidden`}
      >
        {/* Top badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-2.5 py-1 text-[11px] font-bold text-aubergine shadow-sm border border-aubergine/10">
            <VegSymbol size={13} />
            <span>{product.packSize}</span>
          </span>

          {product.serves && (
            <span className="rounded-full bg-aubergine text-saffron px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
              {product.serves}
            </span>
          )}
        </div>

        {/* Steam wisps rising on hover */}
        <SteamSwirls
          color="#D8432F"
          className="pouch-steam absolute top-6 left-1/2 -translate-x-1/2 w-16 h-10 opacity-0 transition-all duration-500"
        />

        {/* Pack image slightly tilted with soft shadow; transparent PNGs have no white box */}
        <Link
          to={`/product/${product.slug}`}
          className="relative w-full h-full flex items-center justify-center focus:outline-none"
          aria-label={`View ${product.name}`}
        >
          <div
            className={`pouch-tilt transition-transform duration-500 ease-out w-full h-full flex items-center justify-center ${
              product.image?.transparent
                ? 'drop-shadow-[0_18px_22px_rgba(43,19,52,0.24)] -rotate-[2deg]'
                : 'max-w-[168px] mx-auto -rotate-[1.5deg]'
            }`}
          >
            {product.image?.transparent ? (
              <SmartImage
                src={product.image?.src}
                fallback={product.image?.fallback}
                alt={`Curriies4U ${product.name} ${product.packSize} pack`}
                fit="contain"
                transparent
                wrapperClassName="w-full h-full"
                className="max-h-full"
              />
            ) : (
              <div className="w-full h-full max-h-[196px] rounded-2xl bg-white p-1.5 shadow-pouch overflow-hidden flex items-center justify-center">
                <SmartImage
                  src={product.image?.src}
                  fallback={product.image?.fallback}
                  alt={`Curriies4U ${product.name} ${product.packSize} pack`}
                  fit="contain"
                  wrapperClassName="w-full h-full rounded-xl bg-white"
                />
              </div>
            )}
          </div>
        </Link>

        {/* Optional quick-view pill */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-3 right-3 z-10 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full bg-cream/95 text-aubergine border border-aubergine/15 shadow-sm hover:bg-saffron transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Info & Actions */}
      <div className={`flex flex-col flex-1 ${compact ? 'p-3.5 sm:p-4' : 'p-5'} bg-cream`}>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-aubergine/65">
            <Clock className="w-3.5 h-3.5 text-tomato" />
            {product.readyTime}
          </span>
          <SpiceLevel level={product.spiceLevel} />
        </div>

        <Link to={`/product/${product.slug}`} className="group/title">
          <h3
            className={`font-serif font-bold text-aubergine group-hover/title:text-tomato transition-colors leading-snug ${
              compact ? 'text-base sm:text-lg' : 'text-xl'
            }`}
          >
            {product.name}
          </h3>
        </Link>

        <p
          className={`text-aubergine/75 mt-1.5 leading-relaxed flex-1 ${
            compact ? 'text-xs line-clamp-2' : 'text-sm line-clamp-2'
          }`}
        >
          {product.shortDescription}
        </p>

        {/* Price + Actions */}
        <div className="mt-4 pt-3.5 border-t border-aubergine/10">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-aubergine/55 block">
                MRP
              </span>
              <span className={`font-serif font-bold text-aubergine ${compact ? 'text-lg' : 'text-2xl'}`}>
                {formatINR(product.mrp)}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-mint bg-mint/10 px-2.5 py-0.5 rounded-full">
              No Palm Oil
            </span>
          </div>

          <div className={`grid ${compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'} gap-2`}>
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="min-h-[44px] px-3 rounded-full bg-saffron text-aubergine font-bold text-xs sm:text-[13px] inline-flex items-center justify-center gap-1.5 hover:bg-saffron-light transition-colors active:scale-[0.98]"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>Add to Cart</span>
            </button>

            <a
              href={product.buyNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 rounded-full border border-aubergine/20 text-aubergine font-bold text-xs sm:text-[13px] inline-flex items-center justify-center gap-1 hover:bg-aubergine hover:text-cream transition-colors"
            >
              <span>Buy Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
