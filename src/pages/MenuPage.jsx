import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowUpRight, Clock } from 'lucide-react';
import { PRODUCTS, PACK_CATEGORIES, formatINR } from '../data/productsData';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import SmartImage from '../components/SmartImage';
import { SpiceCornerArt, SpiceLevel, VegSymbol } from '../components/Decorations';

export default function MenuPage() {
  const [packFilter, setPackFilter] = useState('all');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const { addToCart } = useCart();

  const filteredProducts = useMemo(() => {
    if (packFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === packFilter);
  }, [packFilter]);

  return (
    <main className="pt-[104px] bg-cream text-aubergine min-h-screen">
      {/* Page Header */}
      <section className="relative bg-aubergine text-cream py-12 sm:py-16 overflow-hidden">
        <SpiceCornerArt position="top-right" dark />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3.5 py-1.5 mb-3">
            <VegSymbol size={14} />
            <span className="eyebrow-label text-saffron">100% Vegetarian • Ready in 3 Minutes</span>
          </div>
          <h1 className="font-serif heading-section font-bold text-cream">
            The Curriies4U <span className="italic text-saffron font-medium">Menu &amp; Packs</span>
          </h1>
          <p className="text-sm sm:text-base text-cream/80 mt-2.5 max-w-2xl">
            Browse all 6 signature 300 g vegetarian pouches, curated combos, and value packs — no
            palm oil, no added preservatives, no added MSG, and no artificial colours or flavours.
          </p>
        </div>
      </section>

      {/* Filters & Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Horizontally scrollable filter chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            {PACK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setPackFilter(cat.id)}
                className={`shrink-0 min-h-[44px] px-5 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                  packFilter === cat.id
                    ? 'bg-aubergine text-saffron shadow-sm'
                    : 'bg-sand text-aubergine border border-aubergine/15 hover:bg-sand-dark'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-bold text-mint bg-mint/10 px-3.5 py-2 rounded-full">
            <VegSymbol size={13} />
            <span>Showing {filteredProducts.length} 100% Veg Packs</span>
          </div>
        </div>

        {/* 2-column grid on mobile, 3-column on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
              compact
            />
          ))}
        </div>
      </section>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-aubergine/70 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="qv-title"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream text-aubergine shadow-warm-lg border border-aubergine/15 p-5 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close quick view"
                className="absolute top-4 right-4 z-10 min-w-[44px] min-h-[44px] rounded-full bg-sand inline-flex items-center justify-center hover:bg-saffron transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 rounded-2xl bg-sand p-5 flex items-center justify-center h-60">
                  <SmartImage
                    src={quickViewProduct.image?.src}
                    fallback={quickViewProduct.image?.fallback}
                    alt={quickViewProduct.name}
                    fit="contain"
                    transparent
                    wrapperClassName="w-full h-full"
                    className={
                      quickViewProduct.id === 'dal-tadka'
                        ? 'rounded-xl shadow-pouch'
                        : 'mix-blend-multiply'
                    }
                  />
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-bold">
                      <VegSymbol size={13} />
                      {quickViewProduct.packSize}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-aubergine/70">
                      <Clock className="w-3.5 h-3.5 text-tomato" />
                      {quickViewProduct.readyTime}
                    </span>
                  </div>

                  <h2 id="qv-title" className="font-serif text-2xl sm:text-3xl font-bold">
                    {quickViewProduct.name}
                  </h2>

                  <div className="flex items-center gap-3">
                    <span className="font-serif text-2xl font-bold text-aubergine">
                      {formatINR(quickViewProduct.mrp)}
                    </span>
                    <SpiceLevel level={quickViewProduct.spiceLevel} />
                  </div>

                  <p className="text-sm text-aubergine/80 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  {quickViewProduct.includes && (
                    <ul className="text-xs text-aubergine/75 list-disc pl-4 space-y-0.5">
                      {quickViewProduct.includes.map((inc) => (
                        <li key={inc}>{inc}</li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(quickViewProduct);
                        setQuickViewProduct(null);
                      }}
                      className="flex-1 min-h-[46px] px-5 rounded-full bg-saffron text-aubergine font-bold text-sm inline-flex items-center justify-center gap-1.5 hover:bg-saffron-light"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add to Cart
                    </button>
                    <a
                      href={quickViewProduct.buyNowUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[46px] px-5 rounded-full bg-aubergine text-cream font-bold text-sm inline-flex items-center justify-center gap-1.5 hover:bg-aubergine-light"
                    >
                      Buy Now
                      <ArrowUpRight className="w-4 h-4 text-saffron" />
                    </a>
                  </div>

                  <Link
                    to={`/product/${quickViewProduct.slug}`}
                    className="inline-block text-xs font-bold text-tomato hover:underline pt-1"
                  >
                    View full product details →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
