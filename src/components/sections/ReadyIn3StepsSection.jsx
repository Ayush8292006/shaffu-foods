import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flame, Sparkles, Utensils } from 'lucide-react';
import IMAGES from '../../config/images';
import SmartImage from '../SmartImage';
import { SpiceCornerArt, SteamSwirls } from '../Decorations';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Tear',
    subtitle: 'Open your 300 g Curriies4U pouch',
    description:
      'Pick your favourite 100% vegetarian curry or biryani and open the pouch — no chopping, no soaking, no spice grinding.',
    badge: 'Zero Prep',
    icon: Sparkles,
  },
  {
    num: '02',
    title: 'Heat',
    subtitle: 'Pan, Microwave, or Boiling Water',
    description:
      'Follow the heating instructions on your Curriies4U pouch. In around 3 minutes, your kitchen fills with slow-simmered homestyle aroma.',
    badge: '~3 Minutes',
    icon: Flame,
  },
  {
    num: '03',
    title: 'Enjoy',
    subtitle: 'Ghar Ka Swad, Served Piping Hot',
    description:
      'Pour into a warm bowl, pair with rotis, naan, or steamed rice, and enjoy comforting Indian food without the wait.',
    badge: 'Serve Hot',
    icon: Utensils,
  },
];

export default function ReadyIn3StepsSection() {
  const wrapperRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0.15);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    // Pin only when viewport is tall & wide enough so no details ever clip below the fold
    mm.add('(min-width: 1024px) and (min-height: 700px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top+=96',
        end: '+=120%',
        pin: true,
        pinSpacing: true,
        scrub: 0.4,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);
          const idx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
          setActiveStep(idx);
        },
      });
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  const step = STEPS[activeStep];
  const timerDashOffset = 226 - 226 * Math.min(1, Math.max(0, (scrollProgress - 0.2) / 0.5));

  const selectStep = (idx) => {
    setActiveStep(idx);
    setScrollProgress(idx === 0 ? 0.15 : idx === 1 ? 0.55 : 1);
  };

  return (
    <section
      id="how-it-works"
      ref={wrapperRef}
      className="relative bg-aubergine text-cream py-12 sm:py-16 overflow-hidden"
    >
      <SpiceCornerArt position="top-left" dark />
      <SpiceCornerArt position="bottom-right" dark />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Top header + clickable step pills */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <p className="eyebrow-label text-saffron mb-1.5">How It Works • Ready in 3 Steps</p>
            <h2 className="font-serif heading-section font-bold text-cream">
              From Pouch to Plate in{' '}
              <span className="italic text-saffron font-medium">3 Minutes.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {STEPS.map((s, idx) => (
              <button
                key={s.num}
                type="button"
                onClick={() => selectStep(idx)}
                className={`min-h-[42px] px-3.5 sm:px-4 rounded-full text-xs font-bold transition-colors ${
                  activeStep === idx
                    ? 'bg-saffron text-aubergine shadow-sm'
                    : 'bg-cream/10 text-cream/85 hover:bg-cream/20'
                }`}
              >
                {s.num} {s.title}
              </button>
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 rounded-full bg-cream/15 overflow-hidden mb-6 sm:mb-8">
          <div
            className="h-full bg-saffron rounded-full transition-all duration-300"
            style={{ width: `${Math.max(15, Math.round(scrollProgress * 100))}%` }}
          />
        </div>

        {/* Main 2-column stage: side-by-side from md (768px) upward so nothing is ever clipped */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Big step number, description & interactive 3-step cards */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-4">
              <span className="font-serif text-5xl sm:text-7xl font-bold text-saffron leading-none select-none">
                {step.num}
              </span>
              <div>
                <span className="inline-block rounded-full bg-saffron/20 border border-saffron/45 text-saffron text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 mb-1.5">
                  {step.badge}
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl font-bold text-cream leading-tight">
                  {step.title}
                </h3>
              </div>
            </div>

            <p className="text-base sm:text-xl font-semibold text-sand">{step.subtitle}</p>
            <p className="text-sm sm:text-base text-cream/85 leading-relaxed max-w-lg">
              {step.description}
            </p>

            {/* Interactive 3-step cards (always visible, clickable) */}
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              {STEPS.map((s, idx) => {
                const Icon = s.icon;
                const isActive = activeStep === idx;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => selectStep(idx)}
                    className={`text-left rounded-2xl p-3 border transition-all ${
                      isActive
                        ? 'bg-cream/15 border-saffron text-cream shadow-sm'
                        : 'bg-cream/5 border-cream/15 text-cream/70 hover:bg-cream/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-bold text-saffron">{s.num}</span>
                      <Icon className="w-3.5 h-3.5 text-saffron/85" />
                    </div>
                    <p className="font-serif font-bold text-sm">{s.title}</p>
                    <p className="text-[11px] text-cream/70 mt-0.5 line-clamp-1">{s.badge}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Animated Pouch SVG + 3-Minute Timer Ring + Real 3 Heating Methods */}
          <div className="md:col-span-6">
            <div className="relative rounded-3xl bg-aubergine-light/80 border border-cream/15 p-4 sm:p-6 shadow-warm-lg">
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Interactive Pouch & Bowl SVG */}
                <div className="col-span-7 flex flex-col items-center justify-center relative py-1">
                  <SteamSwirls
                    color="#F5A524"
                    className={`w-20 h-10 transition-opacity duration-500 ${
                      activeStep >= 1 ? 'opacity-90' : 'opacity-25'
                    }`}
                  />

                  <svg viewBox="0 0 220 185" className="w-40 h-36 sm:w-48 sm:h-40" aria-hidden="true">
                    {/* Pouch tear strip */}
                    <g
                      style={{
                        transform:
                          activeStep === 0
                            ? 'translate(0px, 0px) rotate(0deg)'
                            : 'translate(22px, -16px) rotate(14deg)',
                        opacity: activeStep === 2 ? 0.2 : 1,
                        transition: 'transform 0.55s ease, opacity 0.45s ease',
                        transformOrigin: '110px 30px',
                      }}
                    >
                      <path
                        d="M66 28 H154 V17 C154 13 151 10 147 10 H73 C69 10 66 13 66 17 Z"
                        fill="#F5A524"
                      />
                      <line
                        x1="68"
                        y1="28"
                        x2="152"
                        y2="28"
                        stroke="#0F3D2E"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                    </g>

                    {/* Pouch body */}
                    <g
                      style={{
                        transform:
                          activeStep === 2
                            ? 'translate(-20px, -6px) rotate(-24deg)'
                            : activeStep === 1
                            ? 'translate(0px, -4px) scale(1.03)'
                            : 'translate(0px, 0px)',
                        transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                        transformOrigin: '110px 95px',
                      }}
                    >
                      <path
                        d="M66 34 H154 L160 132 C160 138 155 143 149 143 H71 C65 143 60 138 60 132 Z"
                        fill="#087443"
                        stroke="#FFF7E8"
                        strokeWidth="2.5"
                      />
                      <rect x="74" y="48" width="72" height="22" rx="6" fill="#FFF7E8" />
                      <text
                        x="110"
                        y="63"
                        textAnchor="middle"
                        fill="#D8432F"
                        fontSize="10"
                        fontWeight="800"
                        fontFamily="Fraunces, serif"
                      >
                        CURRIIES4U
                      </text>
                      <circle cx="110" cy="102" r="21" fill="#F5A524" />
                      <circle cx="110" cy="102" r="15" fill="#D8432F" opacity="0.88" />
                      <path
                        d="M101 101 Q110 93 119 101 Q110 110 101 101 Z"
                        fill="#FFF7E8"
                        opacity="0.7"
                      />
                    </g>

                    {/* Serving bowl */}
                    <g
                      style={{
                        opacity: activeStep === 2 ? 1 : 0.25,
                        transform: activeStep === 2 ? 'translateY(0px)' : 'translateY(8px)',
                        transition: 'all 0.5s ease',
                      }}
                    >
                      <path
                        d="M84 148 H176 C176 170 158 180 130 180 C102 180 84 170 84 148 Z"
                        fill="#F5A524"
                        stroke="#FFF7E8"
                        strokeWidth="2.5"
                      />
                      <ellipse cx="130" cy="148" rx="46" ry="6" fill="#D8432F" />
                    </g>
                  </svg>
                </div>

                {/* 3-Minute Timer Ring */}
                <div className="col-span-5 flex flex-col items-center justify-center rounded-2xl bg-aubergine/80 border border-cream/15 p-3 sm:p-4 text-center">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24">
                    <svg viewBox="0 0 84 84" className="w-full h-full -rotate-90">
                      <circle
                        cx="42"
                        cy="42"
                        r="36"
                        fill="none"
                        stroke="rgba(255,247,232,0.18)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="42"
                        cy="42"
                        r="36"
                        fill="none"
                        stroke="#F5A524"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray="226"
                        strokeDashoffset={
                          activeStep === 0 ? 175 : activeStep === 1 ? timerDashOffset : 0
                        }
                        className="transition-all duration-300"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-serif text-lg sm:text-xl font-bold text-cream">~3m</span>
                      <span className="text-[9px] uppercase tracking-wider text-saffron font-bold">
                        Timer
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] sm:text-xs text-sand/95 mt-2.5 leading-snug font-medium">
                    Pan • Microwave • Boiling Water
                  </p>
                </div>
              </div>

              {/* Heating reference strip */}
              <div className="mt-4 pt-3.5 border-t border-cream/15 flex items-center gap-3.5">
                <SmartImage
                  src={IMAGES.heatingMethods.src}
                  fallback={IMAGES.heatingMethods.fallback}
                  alt="3 Easy Ways to Enjoy Curriies4U Meals: Pan Heat, Microwave, Boiling Water"
                  wrapperClassName="w-24 h-14 rounded-xl shrink-0 border border-cream/15"
                />
                <p className="text-xs text-cream/80 leading-relaxed">
                  Always follow the heating instructions printed on your Curriies4U pouch for the
                  best taste and texture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
