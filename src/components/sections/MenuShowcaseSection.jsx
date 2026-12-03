import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  SINGLE_PRODUCTS,
  COMBO_PRODUCTS,
  VALUE_PACK_PRODUCTS,
} from '../../data/productsData';
import ProductCard from '../ProductCard';
import SplitHeading from '../SplitHeading';
import SwipeCarousel from '../SwipeCarousel';
import { SpiceCornerArt } from '../Decorations';

gsap.registerPlugin(ScrollTrigger);

export default function MenuShowcaseSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [packTab, setPackTab] = useState('combos');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 640px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top+=92',
          end: () => `+=${getScrollAmount() + 180}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const packList =
    packTab === 'combos'
      ? COMBO_PRODUCTS
      : packTab === 'value-packs'
      ? VALUE_PACK_PRODUCTS
      : SINGLE_PRODUCTS;

  return (
    <div id="menu" className="relative bg-cream text-aubergine">
      {/* PART A: Pinned horizontal showcase of the 6 signature 300 g singles */}
      <section ref={sectionRef} className="relative py-8 sm:py-10 lg:py-8 overflow-hidden">
        <SpiceCornerArt position="top-right" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="eyebrow-label text-tomato mb-1">The Menu • 6 Signature 300 g Pouches</p>
            <SplitHeading className="heading-section font-bold text-aubergine">
              Six Classics, <span className="italic font-medium text-tomato">Zero Shortcuts.</span>
            </SplitHeading>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-aubergine hover:text-tomato transition-colors self-start sm:self-end"
          >
            <span>Explore Full Shop &amp; Filters</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Desktop Pinned Horizontal Track */}
        <div className="hidden lg:block pl-8 xl:pl-16">
          <div ref={trackRef} className="flex gap-5 w-max pr-16">
            {SINGLE_PRODUCTS.map((product) => (
              <div key={product.id} className="w-[310px] xl:w-[330px] shrink-0">
                <ProductCard product={product} showcase />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Swipe-Snap Carousel */}
        <div className="lg:hidden">
          <SwipeCarousel itemCount={SINGLE_PRODUCTS.length} dotColor="dark">
            {SINGLE_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </SwipeCarousel>
        </div>
      </section>

      {/* PART B: Shop by Pack (Singles, Combos, Value Packs) */}
      <section className="relative py-14 sm:py-16 bg-sand/55 border-y border-aubergine/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <p className="eyebrow-label text-mint mb-1.5">Shop By Pack</p>
              <h2 className="font-serif heading-sub font-bold text-aubergine">
                Stock Up with <span className="italic text-tomato">Combos &amp; Value Packs</span>
              </h2>
            </div>

            {/* Horizontally scrollable chip row */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {[
                { id: 'combos', label: 'Combos (3)' },
                { id: 'value-packs', label: 'Value Packs (2)' },
                { id: 'singles', label: 'Singles (6)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPackTab(tab.id)}
                  className={`shrink-0 min-h-[44px] px-5 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                    packTab === tab.id
                      ? 'bg-aubergine text-saffron shadow-sm'
                      : 'bg-cream text-aubergine border border-aubergine/15 hover:bg-sand'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop / Tablet Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Mobile Swipe Carousel */}
          <div className="md:hidden -mx-4">
            <SwipeCarousel itemCount={packList.length} dotColor="dark">
              {packList.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </SwipeCarousel>
          </div>
        </div>
      </section>
    </div>
  );
}
