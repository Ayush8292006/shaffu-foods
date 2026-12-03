import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, ShoppingBag, Smartphone, Store } from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';
import SplitHeading from '../SplitHeading';
import SwipeCarousel from '../SwipeCarousel';
import { SpiceCornerArt } from '../Decorations';

export default function WhereToBuySection() {
  const { directCta, platforms } = SITE_CONFIG.whereToBuy;

  const renderTile = (platform, idx) => (
    <motion.a
      key={platform.id}
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: idx * 0.06 }}
      className="group flex flex-col justify-between h-full rounded-3xl bg-cream text-aubergine p-5 sm:p-6 border border-aubergine/15 shadow-warm hover:shadow-warm-lg transition-all lg:hover:-translate-y-1"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-aubergine">
            {platform.badge}
          </span>
          <span className="w-9 h-9 rounded-full bg-aubergine text-saffron inline-flex items-center justify-center group-hover:scale-105 transition-transform">
            {platform.id === 'playstore' ? (
              <Smartphone className="w-4 h-4" />
            ) : (
              <ArrowUpRight className="w-4 h-4" />
            )}
          </span>
        </div>
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-aubergine">
          {platform.name}
        </h3>
        <p className="text-xs sm:text-sm text-aubergine/75 mt-1.5">{platform.tagline}</p>
      </div>

      <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-tomato group-hover:underline">
        Visit Store →
      </span>
    </motion.a>
  );

  return (
    <section
      id="where-to-buy"
      className="relative bg-saffron text-aubergine py-16 sm:py-24 overflow-hidden"
    >
      <SpiceCornerArt position="top-right" />
      <SpiceCornerArt position="bottom-left" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="eyebrow-label text-aubergine/80 mb-2">Where To Buy Curriies4U</p>
          <SplitHeading className="heading-section font-bold text-aubergine">
            Order Direct or From Your <span className="italic font-medium">Favourite App.</span>
          </SplitHeading>
        </div>

        {/* Main Direct Store Banner */}
        <div className="rounded-[2rem] bg-aubergine text-cream p-6 sm:p-8 lg:p-10 mb-8 shadow-warm-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron/20 border border-saffron/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-saffron">
              <Store className="w-3.5 h-3.5" />
              {directCta.badge}
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-cream">
              {directCta.name}
            </h3>
            <p className="text-sm sm:text-base text-sand/90">{directCta.subtitle}</p>
          </div>

          <a
            href={directCta.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 min-h-[52px] px-7 rounded-full bg-saffron text-aubergine font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-saffron-light transition-transform active:scale-[0.98]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Shop Direct Now</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Desktop 5-col grid */}
        <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          {platforms.map((p, idx) => renderTile(p, idx))}
        </div>

        {/* Mobile swipe carousel */}
        <div className="md:hidden -mx-4">
          <SwipeCarousel itemCount={platforms.length} dotColor="saffron">
            {platforms.map((p, idx) => renderTile(p, idx))}
          </SwipeCarousel>
        </div>

        {/* Find it near you note */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-aubergine/10 border border-aubergine/15 px-5 py-3.5 text-xs sm:text-sm font-medium text-aubergine">
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0 text-aubergine" />
            <span>
              <strong>Find it near you:</strong> Availability on Instamart and BigBasket varies by
              pincode. You can always order nationwide via shaffufoods.in or WhatsApp.
            </span>
          </span>
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline underline-offset-4 hover:text-aubergine-light shrink-0"
          >
            Ask on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
