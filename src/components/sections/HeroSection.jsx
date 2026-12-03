import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock, ShieldCheck } from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';
import IMAGES from '../../config/images';
import SmartImage from '../SmartImage';
import { RotatingSeal, SpiceCornerArt, SteamSwirls, VegSymbol } from '../Decorations';

export default function HeroSection({ introDone = true }) {
  const animState = introDone ? 'visible' : 'hidden';

  return (
    <section
      aria-label="Curriies4U Hero"
      className="relative min-h-[100svh] bg-aubergine text-cream pt-[118px] sm:pt-[128px] pb-14 sm:pb-20 flex items-center overflow-hidden"
    >
      {/* Warm ambient spice glow (zero cold blues, zero neon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[460px] h-[460px] rounded-full bg-saffron/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-10%] w-[380px] h-[380px] rounded-full bg-tomato/15 blur-[100px]"
      />

      <SpiceCornerArt position="top-left" dark />
      <SpiceCornerArt position="bottom-right" dark />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left editorial copy */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <motion.div
              initial="hidden"
              animate={animState}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.05 } },
              }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full bg-cream/10 border border-cream/15 px-3.5 py-1.5"
            >
              <VegSymbol size={14} />
              <span className="eyebrow-label text-saffron">
                Heat &amp; Eat • No Palm Oil &amp; No Added Preservatives
              </span>
            </motion.div>

            {/* Masked line-by-line headline */}
            <h1 className="font-serif heading-hero font-bold text-cream">
              {['Restaurant-Style', 'Curries. Ready'].map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial="hidden"
                    animate={animState}
                    variants={{
                      hidden: { y: '105%', opacity: 0 },
                      visible: {
                        y: '0%',
                        opacity: 1,
                        transition: { duration: 0.72, delay: 0.12 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden">
                <motion.span
                  className="block italic text-saffron font-semibold"
                  initial="hidden"
                  animate={animState}
                  variants={{
                    hidden: { y: '105%', opacity: 0 },
                    visible: {
                      y: '0%',
                      opacity: 1,
                      transition: { duration: 0.72, delay: 0.34, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  When You Are.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial="hidden"
              animate={animState}
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.42 } },
              }}
              className="text-cream/80 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              <strong className="text-cream font-semibold">Ghar ka swad without the wait.</strong>{' '}
              100% vegetarian Indian classics from{' '}
              <span className="text-sand font-medium">Shaffu Foods</span> — ready in about 3 minutes
              with no palm oil, no added preservatives, no added MSG, and no artificial colours or
              flavours.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial="hidden"
              animate={animState}
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.52 } },
              }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                to="/menu"
                className="min-h-[48px] px-6 sm:px-7 rounded-full bg-saffron text-aubergine font-bold text-sm sm:text-base inline-flex items-center gap-2 hover:bg-saffron-light transition-transform active:scale-[0.98] shadow-warm"
              >
                <span>Explore The Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={SITE_CONFIG.directShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-5 sm:px-6 rounded-full border border-cream/30 bg-cream/5 text-cream font-semibold text-sm sm:text-base inline-flex items-center gap-1.5 hover:bg-cream hover:text-aubergine transition-colors"
              >
                <span>Shop on shaffufoods.in</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Trust micro-strip (strictly real claims) */}
            <motion.div
              initial="hidden"
              animate={animState}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { duration: 0.6, delay: 0.65 } },
              }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-sand/90"
            >
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-saffron" />
                Ready in ~3 minutes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-saffron" />
                No Palm Oil • No Added MSG
              </span>
              <a
                href="https://www.bigbasket.com/pb/curriies4u/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-saffron/70 hover:text-saffron"
              >
                Also on BigBasket &amp; Instamart
              </a>
            </motion.div>
          </div>

          {/* Right Visual Stage: Pouch Trio with Floating Steam + Rotating Seal */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial="hidden"
              animate={animState}
              variants={{
                hidden: { scale: 1.12, opacity: 0 },
                visible: {
                  scale: 1,
                  opacity: 1,
                  transition: { duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="relative mx-auto max-w-[540px] rounded-[2rem] bg-gradient-to-br from-aubergine-light via-[#144A38] to-aubergine-dark border border-cream/15 p-5 sm:p-8 shadow-warm-lg"
            >
              {/* Subtle radial saffron plate */}
              <div
                aria-hidden="true"
                className="absolute inset-x-8 bottom-8 h-28 rounded-full bg-saffron/20 blur-2xl"
              />

              {/* Steam wisps above the pouch trio */}
              <SteamSwirls
                color="#F5A524"
                className="absolute -top-6 left-1/2 -translate-x-1/2 w-28 h-14 opacity-75"
              />

              {/* Rotating circular badge */}
              <div className="absolute -top-6 -right-3 sm:-top-7 sm:-right-6 z-20">
                <RotatingSeal />
              </div>

              {/* Pouch Trio dropping in with bounce & slight rotation */}
              <div className="relative z-10 flex items-end justify-center gap-1 sm:gap-2 pt-4 pb-2 min-h-[250px] sm:min-h-[330px]">
                {/* Left pack: Hyderabadi Veg Biryani */}
                <motion.div
                  initial="hidden"
                  animate={animState}
                  variants={{
                    hidden: { y: -48, opacity: 0, rotate: -14 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      rotate: -7,
                      transition: { type: 'spring', stiffness: 150, damping: 14, delay: 0.38 },
                    },
                  }}
                  className="w-[34%] -mr-4 sm:-mr-6 z-10 drop-shadow-[0_20px_28px_rgba(0,0,0,0.45)]"
                >
                  <SmartImage
                    src={IMAGES.packs['hyderabadi-veg-biryani'].src}
                    fallback={IMAGES.packs['hyderabadi-veg-biryani'].fallback}
                    alt="Curriies4U Hyderabadi Veg Biryani 300 g pouch"
                    fit="contain"
                    transparent
                    priority
                    wrapperClassName="aspect-[3/4]"
                  />
                </motion.div>

                {/* Center hero pack: Mutter Paneer */}
                <motion.div
                  initial="hidden"
                  animate={animState}
                  variants={{
                    hidden: { y: -60, opacity: 0, scale: 0.9 },
                    visible: {
                      y: -10,
                      opacity: 1,
                      scale: 1,
                      transition: { type: 'spring', stiffness: 145, damping: 13, delay: 0.28 },
                    },
                  }}
                  className="w-[42%] z-20 drop-shadow-[0_26px_36px_rgba(0,0,0,0.55)] animate-float-gentle"
                >
                  <SmartImage
                    src={IMAGES.packs['mutter-paneer'].src}
                    fallback={IMAGES.packs['mutter-paneer'].fallback}
                    alt="Curriies4U Mutter Paneer 300 g pouch"
                    fit="contain"
                    transparent
                    priority
                    wrapperClassName="aspect-[3/4]"
                  />
                </motion.div>

                {/* Right pack: Punjabi Chole */}
                <motion.div
                  initial="hidden"
                  animate={animState}
                  variants={{
                    hidden: { y: -48, opacity: 0, rotate: 14 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      rotate: 7,
                      transition: { type: 'spring', stiffness: 150, damping: 14, delay: 0.46 },
                    },
                  }}
                  className="w-[34%] -ml-4 sm:-ml-6 z-10 drop-shadow-[0_20px_28px_rgba(0,0,0,0.45)]"
                >
                  <SmartImage
                    src={IMAGES.packs['punjabi-chole'].src}
                    fallback={IMAGES.packs['punjabi-chole'].fallback}
                    alt="Curriies4U Punjabi Chole 300 g pouch"
                    fit="contain"
                    transparent
                    priority
                    wrapperClassName="aspect-[3/4]"
                  />
                </motion.div>
              </div>

              {/* Bottom caption pill inside hero card */}
              <div className="relative z-20 mt-3 flex items-center justify-between gap-3 rounded-2xl bg-cream/10 backdrop-blur-sm border border-cream/15 px-4 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={IMAGES.categories['dal-makhani'].src}
                    alt="Dal Makhani bowl"
                    className="w-9 h-9 rounded-full object-cover border border-saffron/60 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-cream truncate">6 Signature Veg Meals + Combos</p>
                    <p className="text-[11px] text-sand/85 truncate">Starting at ₹159 • 300 g pouches</p>
                  </div>
                </div>
                <Link
                  to="/menu"
                  className="shrink-0 text-xs font-bold text-saffron hover:underline"
                >
                  View all →
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
