import React from 'react';
import { motion } from 'framer-motion';
import { Ban, Clock, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';
import SplitHeading from '../SplitHeading';
import SwipeCarousel from '../SwipeCarousel';
import { SpiceCornerArt, VegSymbol } from '../Decorations';

const ICON_MAP = {
  'veg-clean': Leaf,
  'no-preservatives': ShieldCheck,
  'ready-3-mins': Clock,
  'ghar-ka-swad': HeartHandshake,
};

const CARD_STYLES = [
  'bg-sand border-aubergine/15 -rotate-[1deg]',
  'bg-cream border-tomato/25 rotate-[1deg]',
  'bg-sand border-saffron/50 -rotate-[0.75deg]',
  'bg-cream border-mint/30 rotate-[0.8deg]',
];

export default function WhyCurriiesSection() {
  const { notInside, whyCards } = SITE_CONFIG.claims;

  const renderCard = (card, idx) => {
    const Icon = ICON_MAP[card.id] || ShieldCheck;
    return (
      <motion.div
        key={card.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, delay: idx * 0.08 }}
        className={`h-full rounded-3xl border-2 p-6 shadow-warm flex flex-col justify-between transition-transform duration-300 lg:hover:rotate-0 lg:hover:-translate-y-1 ${CARD_STYLES[idx % CARD_STYLES.length]}`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-5">
            <span className="w-11 h-11 rounded-2xl bg-aubergine text-saffron inline-flex items-center justify-center shadow-sm">
              <Icon className="w-5 h-5" />
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                card.accent === 'mint'
                  ? 'bg-mint/15 text-mint'
                  : card.accent === 'tomato'
                  ? 'bg-tomato/15 text-tomato'
                  : card.accent === 'saffron'
                  ? 'bg-saffron/30 text-aubergine'
                  : 'bg-aubergine/10 text-aubergine'
              }`}
            >
              {card.accent === 'mint' && <VegSymbol size={12} />}
              {card.badge}
            </span>
          </div>
          <h3 className="font-serif text-xl font-bold text-aubergine leading-snug mb-2.5">
            {card.title}
          </h3>
          <p className="text-sm text-aubergine/75 leading-relaxed">{card.description}</p>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="why-curriies4u"
      className="relative bg-cream text-aubergine py-16 sm:py-24 overflow-hidden"
    >
      <SpiceCornerArt position="top-left" />
      <SpiceCornerArt position="bottom-right" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* What's NOT Inside animated cross-out strip */}
        <div className="rounded-3xl bg-aubergine text-cream p-6 sm:p-8 lg:p-10 mb-14 shadow-warm-lg relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <p className="eyebrow-label text-saffron mb-1.5">Honest Ingredients Promise</p>
              <h2 className="font-serif heading-sub font-bold text-cream">
                What&apos;s <span className="italic text-tomato">NOT</span> Inside Every Pouch
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
              {notInside.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative rounded-2xl bg-cream/10 border border-tomato/50 px-3.5 py-4 text-center overflow-hidden"
                >
                  <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-tomato text-cream flex items-center justify-center">
                    <Ban className="w-4 h-4" />
                  </div>
                  <p className="relative inline-block font-serif font-bold text-sm sm:text-base text-cream">
                    <span>{item.label}</span>
                    {/* Animated Tomato Red strike-through line */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.5, delay: 0.25 + idx * 0.1 }}
                      className="absolute left-[-4px] right-[-4px] top-1/2 h-[2.5px] bg-tomato origin-left -rotate-3"
                    />
                  </p>
                  <p className="text-[11px] text-sand/80 mt-1">{item.note}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Curriies4U 4 sticker cards */}
        <div className="max-w-2xl mb-10">
          <p className="eyebrow-label text-mint mb-2">Why Curriies4U</p>
          <SplitHeading className="heading-section font-bold text-aubergine">
            Nutritious &amp; Delicious, <span className="italic text-tomato font-medium">Always.</span>
          </SplitHeading>
        </div>

        {/* Desktop 4-col grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyCards.map((card, idx) => renderCard(card, idx))}
        </div>

        {/* Mobile swipe carousel */}
        <div className="md:hidden -mx-4">
          <SwipeCarousel itemCount={whyCards.length} dotColor="dark">
            {whyCards.map((card, idx) => renderCard(card, idx))}
          </SwipeCarousel>
        </div>
      </div>
    </section>
  );
}
