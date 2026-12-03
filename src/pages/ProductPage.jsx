import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Clock, ShoppingBag } from 'lucide-react';
import { PRODUCTS, getProductBySlug, formatINR } from '../data/productsData';
import SITE_CONFIG from '../config/siteConfig';
import { useCart } from '../context/CartContext';
import SmartImage from '../components/SmartImage';
import ProductCard from '../components/ProductCard';
import SwipeCarousel from '../components/SwipeCarousel';
import { SpiceLevel, VegSymbol } from '../components/Decorations';

const TABS = [
  { id: 'about', label: 'About' },
  { id: 'heat', label: 'How to Heat' },
  { id: 'storage', label: 'Storage' },
  { id: 'reviews', label: 'Reviews' },
];

export default function ProductPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addToCart } = useCart();

  const [activePhoto, setActivePhoto] = useState(0);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    setActivePhoto(0);
    setActiveTab('about');
  }, [slug]);

  if (!product) {
    return (
      <main className="pt-36 pb-20 px-4 text-center bg-cream min-h-[70vh]">
        <h1 className="font-serif text-3xl font-bold text-aubergine">Dish Not Found</h1>
        <p className="text-sm text-aubergine/75 mt-2 mb-6">
          Explore all 6 signature meals, combos, and value packs on our menu page.
        </p>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-saffron text-aubergine font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>
      </main>
    );
  }

  const gallery = [
    { label: 'Pouch Pack', img: product.image, isBowl: false },
    { label: 'Served Bowl', img: product.bowlImage, isBowl: true },
  ];

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main className="pt-[112px] bg-cream text-aubergine pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-aubergine/70 hover:text-tomato"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to The Menu
          </Link>
        </div>

        {/* Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="rounded-[2rem] bg-sand border border-aubergine/10 p-6 sm:p-10 flex items-center justify-center h-[320px] sm:h-[420px] shadow-warm">
              {gallery[activePhoto].isBowl ? (
                <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-cream shadow-warm-lg">
                  <SmartImage
                    src={gallery[activePhoto].img?.src}
                    fallback={gallery[activePhoto].img?.fallback}
                    alt={`${product.name} served bowl`}
                    wrapperClassName="w-full h-full"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <SmartImage
                    src={gallery[activePhoto].img?.src}
                    fallback={gallery[activePhoto].img?.fallback}
                    alt={`Curriies4U ${product.name} ${product.packSize}`}
                    fit="contain"
                    transparent
                    wrapperClassName="w-full h-full max-w-[280px]"
                    className={
                      product.id === 'dal-tadka'
                        ? 'rounded-xl shadow-pouch'
                        : 'mix-blend-multiply drop-shadow-[0_14px_20px_rgba(15,61,46,0.2)]'
                    }
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {gallery.map((g, idx) => (
                <button
                  key={g.label}
                  type="button"
                  onClick={() => setActivePhoto(idx)}
                  className={`min-h-[48px] rounded-2xl border px-4 py-2 text-xs font-bold transition-colors ${
                    activePhoto === idx
                      ? 'bg-aubergine text-saffron border-aubergine'
                      : 'bg-sand/60 text-aubergine border-aubergine/15 hover:bg-sand'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/10 text-mint px-3 py-1 text-xs font-bold">
                <VegSymbol size={13} />
                100% Vegetarian
              </span>
              <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-aubergine">
                {product.packSize}
              </span>
              {product.serves && (
                <span className="rounded-full bg-aubergine text-saffron px-3 py-1 text-xs font-bold">
                  {product.serves}
                </span>
              )}
            </div>

            <h1 className="font-serif heading-section font-bold text-aubergine">{product.name}</h1>

            <div className="flex flex-wrap items-center gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-aubergine/55 block">
                  MRP (Inclusive of taxes)
                </span>
                <span className="font-serif text-3xl sm:text-4xl font-bold text-aubergine">
                  {formatINR(product.mrp)}
                </span>
              </div>
              <div className="pl-4 border-l border-aubergine/15">
                <span className="text-[11px] uppercase tracking-wider font-bold text-aubergine/55 block mb-1">
                  Spice ({product.spiceNote})
                </span>
                <SpiceLevel level={product.spiceLevel} />
              </div>
            </div>

            <p className="text-sm sm:text-base text-aubergine/80 leading-relaxed">
              {product.description}
            </p>

            {product.includes && (
              <div className="rounded-2xl bg-sand/70 border border-aubergine/10 p-4">
                <p className="eyebrow-label text-aubergine/70 mb-2">What&apos;s Included</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
                  {product.includes.map((inc) => (
                    <li key={inc} className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4 text-mint shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Real Claims Checklist */}
            <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-aubergine/85">
              {[
                'No Palm Oil',
                'No Added Preservatives',
                'No Added MSG',
                'No Artificial Colours or Flavours',
              ].map((claim) => (
                <div
                  key={claim}
                  className="rounded-xl bg-sand/60 border border-aubergine/10 px-3 py-2 inline-flex items-center gap-2"
                >
                  <Check className="w-3.5 h-3.5 text-mint shrink-0" />
                  <span>{claim}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="flex-1 min-h-[50px] px-6 rounded-full bg-saffron text-aubergine font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-saffron-light transition-colors shadow-warm"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>

              <a
                href={product.buyNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[50px] px-6 rounded-full bg-aubergine text-cream font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-aubergine-light transition-colors"
              >
                <span>Buy on shaffufoods.in</span>
                <ArrowUpRight className="w-4 h-4 text-saffron" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-aubergine/75 pt-1">
              <a
                href={product.bigBasketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-4 hover:text-tomato inline-flex items-center gap-1"
              >
                Also available on BigBasket <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-tomato" />
                {product.readyTime}
              </span>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <section className="mt-12 sm:mt-16 rounded-3xl bg-sand/70 border border-aubergine/12 p-5 sm:p-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 border-b border-aubergine/10">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`shrink-0 min-h-[42px] px-5 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                  activeTab === t.id
                    ? 'bg-aubergine text-saffron'
                    : 'bg-cream text-aubergine hover:bg-sand'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="pt-5 text-sm sm:text-base text-aubergine/80 leading-relaxed max-w-3xl">
            {activeTab === 'about' && (
              <div className="space-y-3">
                <p>{product.description}</p>
                <p>
                  <strong>Serving Idea:</strong> {product.servingIdea.tip}
                </p>
              </div>
            )}
            {activeTab === 'heat' && (
              <div className="space-y-2.5">
                <p>
                  Follow the heating instructions printed on your Curriies4U pouch. Ready in around{' '}
                  <strong>3 minutes</strong> — whether you heat it in a pan, microwave, or boiling
                  water.
                </p>
                <p className="text-xs text-aubergine/65">
                  Made for travel, office lunches, hostel meals, and busy days — ghar ka swad
                  without the wait.
                </p>
              </div>
            )}
            {activeTab === 'storage' && (
              <p>
                Storage instructions placeholder: Please refer to the back of your Curriies4U pouch
                for storage guidance. (Editable in ProductPage.jsx once official text is supplied.)
              </p>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-3">
                {SITE_CONFIG.reviews.slice(0, 2).map((r) => (
                  <div key={r.id} className="rounded-2xl bg-cream p-4 border border-aubergine/10">
                    <p className="font-serif italic text-aubergine">&ldquo;{r.quote}&rdquo;</p>
                    <p className="text-xs font-bold text-aubergine/65 mt-2">
                      {r.name} — {r.role}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-14">
          <h2 className="font-serif heading-sub font-bold text-aubergine mb-6">
            You May Also <span className="italic text-tomato font-medium">Enjoy</span>
          </h2>

          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} compact />
            ))}
          </div>

          <div className="md:hidden -mx-4">
            <SwipeCarousel itemCount={related.length} dotColor="dark">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </SwipeCarousel>
          </div>
        </section>
      </div>
    </main>
  );
}
