import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, PackageCheck, Truck, ArrowRight } from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';
import SplitHeading from '../SplitHeading';
import SwipeCarousel from '../SwipeCarousel';
import BusinessModal from '../BusinessModal';
import { SpiceCornerArt } from '../Decorations';

const B2B_PILLARS = [
  {
    id: 'bulk',
    title: 'Bulk & Institutional Supply',
    description:
      'Consistent 100% vegetarian Indian meals for hostels, corporate pantries, travel operators, campuses, and catering teams.',
    icon: Building2,
    tag: 'High Volume',
  },
  {
    id: 'private-label',
    title: 'Private Label & Custom Packs',
    description:
      'Partner with Shaffu Foods to craft homestyle heat-and-eat Indian curries under your own retail or hospitality brand.',
    icon: PackageCheck,
    tag: 'White Label',
  },
  {
    id: 'distributors',
    title: 'Distributors & Retail Partners',
    description:
      'Bring Curriies4U to supermarkets, modern trade, Kirana stores, and regional distribution networks across India.',
    icon: Truck,
    tag: 'Pan-India Trade',
  },
];

function CountUpStat({ value, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;
    if (value === 0) {
      setDisplay(0);
      return;
    }
    const duration = 850;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="rounded-3xl bg-cream/8 border border-cream/15 p-6 text-center flex flex-col justify-center h-full"
    >
      <p className="font-serif text-4xl sm:text-5xl font-bold text-saffron tabular-nums">
        {display}
        {suffix}
      </p>
      <p className="text-xs sm:text-sm text-cream/85 font-medium mt-2">{label}</p>
    </div>
  );
}

export default function BusinessAndStatsSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('Bulk & Institutional Supply');

  const openQuote = (type) => {
    setSelectedType(type);
    setModalOpen(true);
  };

  const renderB2BCard = (item, idx) => {
    const Icon = item.icon;
    return (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: idx * 0.08 }}
        className="h-full rounded-3xl bg-sand border border-aubergine/12 p-6 sm:p-7 shadow-warm flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-5">
            <span className="w-12 h-12 rounded-2xl bg-aubergine text-saffron inline-flex items-center justify-center">
              <Icon className="w-5 h-5" />
            </span>
            <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-aubergine">
              {item.tag}
            </span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-aubergine">{item.title}</h3>
          <p className="text-sm text-aubergine/75 mt-2.5 leading-relaxed">{item.description}</p>
        </div>

        <button
          type="button"
          onClick={() => openQuote(item.title)}
          className="mt-6 min-h-[44px] w-full rounded-full bg-cream border border-aubergine/20 text-aubergine font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 hover:bg-aubergine hover:text-cream transition-colors"
        >
          <span>Request a Quote</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    );
  };

  return (
    <>
      {/* FOR BUSINESS */}
      <section id="business" className="relative bg-cream text-aubergine py-16 sm:py-24 overflow-hidden">
        <SpiceCornerArt position="top-left" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
            <div className="max-w-2xl">
              <p className="eyebrow-label text-tomato mb-2">For Business • B2B &amp; Trade</p>
              <SplitHeading className="heading-section font-bold text-aubergine">
                Partner With <span className="italic font-medium text-tomato">Shaffu Foods.</span>
              </SplitHeading>
            </div>
            <button
              type="button"
              onClick={() => openQuote('Bulk & Institutional Supply')}
              className="self-start lg:self-end min-h-[48px] px-7 rounded-full bg-saffron text-aubergine font-bold text-sm inline-flex items-center gap-2 hover:bg-saffron-light transition-colors shadow-warm"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop 3-col grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {B2B_PILLARS.map((item, idx) => renderB2BCard(item, idx))}
          </div>

          {/* Mobile swipe carousel */}
          <div className="md:hidden -mx-4">
            <SwipeCarousel itemCount={B2B_PILLARS.length} dotColor="dark">
              {B2B_PILLARS.map((item, idx) => renderB2BCard(item, idx))}
            </SwipeCarousel>
          </div>
        </div>
      </section>

      {/* STATS BAND (Midnight Aubergine) */}
      <section aria-label="Curriies4U by the numbers" className="relative bg-aubergine text-cream py-14 sm:py-16 overflow-hidden">
        <SpiceCornerArt position="bottom-right" dark />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden md:grid md:grid-cols-4 gap-5">
            {SITE_CONFIG.stats.map((st) => (
              <CountUpStat key={st.id} value={st.value} suffix={st.suffix} label={st.label} />
            ))}
          </div>

          <div className="md:hidden -mx-4">
            <SwipeCarousel
              itemCount={SITE_CONFIG.stats.length}
              dotColor="light"
              itemClassName="flex-[0_0_72%] scroll-snap-align-start snap-start"
            >
              {SITE_CONFIG.stats.map((st) => (
                <CountUpStat key={st.id} value={st.value} suffix={st.suffix} label={st.label} />
              ))}
            </SwipeCarousel>
          </div>
        </div>
      </section>

      <BusinessModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType={selectedType}
      />
    </>
  );
}
