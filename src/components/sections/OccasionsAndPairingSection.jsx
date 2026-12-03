import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';
import IMAGES from '../../config/images';
import { SINGLE_PRODUCTS, formatINR } from '../../data/productsData';
import SmartImage from '../SmartImage';
import SplitHeading from '../SplitHeading';
import SwipeCarousel from '../SwipeCarousel';
import { SpiceCornerArt, VegSymbol } from '../Decorations';

export default function OccasionsAndPairingSection() {
  const [selectedDishId, setSelectedDishId] = useState(SINGLE_PRODUCTS[0].id);
  const selectedDish =
    SINGLE_PRODUCTS.find((p) => p.id === selectedDishId) || SINGLE_PRODUCTS[0];

  const renderOccasionCard = (item) => {
    const img = IMAGES.occasions[item.id] || IMAGES.heroBanner;
    return (
      <div
        key={item.id}
        className="group relative rounded-3xl overflow-hidden bg-aubergine text-cream shadow-warm h-[280px] sm:h-[310px] flex flex-col justify-end p-5"
      >
        <SmartImage
          src={img.src}
          fallback={img.fallback}
          alt={item.title}
          wrapperClassName="absolute inset-0 w-full h-full"
          className="transition-transform duration-700 lg:group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-aubergine via-aubergine/55 to-transparent"
        />
        <div className="relative z-10">
          <h3 className="font-serif text-xl font-bold text-saffron">{item.title}</h3>
          <p className="text-xs sm:text-sm text-cream/90 mt-1.5 leading-relaxed">{item.line}</p>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* PERFECT FOR */}
      <section className="relative bg-sand py-16 sm:py-20 overflow-hidden border-y border-aubergine/10">
        <SpiceCornerArt position="top-right" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-9">
            <p className="eyebrow-label text-tomato mb-1.5">Made For Real Life</p>
            <SplitHeading className="heading-section font-bold text-aubergine">
              Perfect For Every <span className="italic font-medium text-tomato">Hunger Moment.</span>
            </SplitHeading>
          </div>

          {/* Desktop 5-col grid */}
          <div className="hidden lg:grid lg:grid-cols-5 gap-4">
            {SITE_CONFIG.occasions.map((item) => renderOccasionCard(item))}
          </div>

          {/* Tablet 3-col / Mobile Swipe Carousel */}
          <div className="lg:hidden -mx-4">
            <SwipeCarousel itemCount={SITE_CONFIG.occasions.length} dotColor="dark">
              {SITE_CONFIG.occasions.map((item) => renderOccasionCard(item))}
            </SwipeCarousel>
          </div>
        </div>
      </section>

      {/* PAIR IT WITH (Interactive serving ideas with real top-down curry bowls) */}
      <section className="relative bg-cream py-16 sm:py-24 overflow-hidden">
        <SpiceCornerArt position="bottom-left" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="eyebrow-label text-mint mb-1.5">Serving Ideas</p>
              <SplitHeading className="heading-section font-bold text-aubergine">
                Pair It With <span className="italic font-medium text-tomato">Rice, Roti or Naan.</span>
              </SplitHeading>
            </div>
            <p className="text-sm text-aubergine/70 max-w-md">
              Tap any Curriies4U meal below to explore our favourite homestyle serving idea.
            </p>
          </div>

          {/* Dish selector chips (horizontally scrollable on mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
            {SINGLE_PRODUCTS.map((dish) => {
              const active = dish.id === selectedDish.id;
              return (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => setSelectedDishId(dish.id)}
                  className={`shrink-0 min-h-[44px] pl-2 pr-4 rounded-full inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold border transition-all ${
                    active
                      ? 'bg-aubergine text-saffron border-aubergine shadow-warm'
                      : 'bg-sand/70 text-aubergine border-aubergine/15 hover:bg-sand'
                  }`}
                >
                  <img
                    src={dish.bowlImage.src}
                    alt=""
                    className="w-7 h-7 rounded-full object-cover border border-cream/50"
                  />
                  <span>{dish.name}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive pairing card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDish.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-[2rem] bg-sand/75 border border-aubergine/10 p-6 sm:p-8 lg:p-10 shadow-warm"
            >
              {/* Left: Top-down real bowl visual + pairing plate */}
              <div className="lg:col-span-5 flex items-center justify-center relative py-2">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-2 bg-cream shadow-warm-lg border-4 border-saffron/40">
                  <SmartImage
                    src={selectedDish.bowlImage.src}
                    fallback={selectedDish.bowlImage.fallback}
                    alt={`Serving of Curriies4U ${selectedDish.name}`}
                    wrapperClassName="w-full h-full rounded-full"
                  />
                </div>
                <div className="absolute -bottom-2 right-2 sm:right-6 rounded-2xl bg-aubergine text-cream px-4 py-2.5 shadow-warm border border-saffron/40">
                  <p className="text-[10px] uppercase tracking-wider text-saffron font-bold">
                    Best Served With
                  </p>
                  <p className="font-serif text-sm font-bold">{selectedDish.servingIdea.pairing}</p>
                </div>
              </div>

              {/* Right: Serving Idea Card */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-xs font-bold text-aubergine border border-aubergine/10">
                    <VegSymbol size={13} />
                    100% Vegetarian • {selectedDish.packSize}
                  </span>
                  <span className="rounded-full bg-saffron/30 px-3 py-1 text-xs font-bold text-aubergine">
                    MRP {formatINR(selectedDish.mrp)}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl font-bold text-aubergine">
                  {selectedDish.name} <span className="italic text-tomato font-medium">+</span>{' '}
                  {selectedDish.servingIdea.pairing}
                </h3>

                <p className="text-sm sm:text-base text-aubergine/80 leading-relaxed">
                  {selectedDish.servingIdea.tip}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <UtensilsCrossed className="w-4 h-4 text-tomato mr-1" />
                  {selectedDish.servingIdea.bestWith.map((side) => (
                    <span
                      key={side}
                      className="rounded-full bg-cream border border-aubergine/15 px-3.5 py-1 text-xs font-semibold text-aubergine"
                    >
                      {side}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to={`/product/${selectedDish.slug}`}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-aubergine text-cream font-bold text-sm hover:bg-aubergine-light transition-colors"
                  >
                    <span>Explore {selectedDish.name}</span>
                    <ArrowRight className="w-4 h-4 text-saffron" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
