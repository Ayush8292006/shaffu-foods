import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'curriies4u_intro_seen_v1';

export default function OpeningSequence({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [phase, setPhase] = useState(1); // 1: fill pot 0-100%, 2: pouch tear & wordmark, 3: saffron circle wipe
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    document.body.style.overflow = '';
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    document.body.style.overflow = 'hidden';

    if (prefersReduced) {
      const t = window.setTimeout(finish, 450);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = '';
      };
    }

    // Phase 1: 0 -> 100% over ~1.45s
    const start = performance.now();
    const fillDuration = 1450;
    let rafId;
    let t2;
    let t3;

    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / fillDuration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase(2);
        t2 = window.setTimeout(() => {
          setPhase(3);
          t3 = window.setTimeout(finish, 780);
        }, 1250);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      document.body.style.overflow = '';
    };
  }, [visible, finish]);

  if (!visible) return null;

  const brandLetters = 'Curriies4U'.split('');

  return (
    <AnimatePresence>
      <motion.div
        key="opening-sequence"
        className="fixed inset-0 z-[100] flex items-center justify-center bg-aubergine text-cream overflow-hidden"
        initial={{ opacity: 1 }}
        animate={
          reducedMotion
            ? { opacity: 0 }
            : phase === 3
            ? { clipPath: 'circle(0% at 50% 50%)', opacity: 1 }
            : { clipPath: 'circle(150% at 50% 50%)', opacity: 1 }
        }
        transition={
          reducedMotion
            ? { duration: 0.4 }
            : { duration: 0.78, ease: [0.76, 0, 0.24, 1] }
        }
        style={{ willChange: 'clip-path, opacity' }}
      >
        {/* Saffron ring aura during wipe */}
        {phase === 3 && !reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none border-[26px] border-saffron/90 rounded-full"
            initial={{ scale: 1.7, opacity: 1 }}
            animate={{ scale: 0.05, opacity: 0.85 }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          />
        )}

        {/* Top-right Skip button */}
        <button
          type="button"
          onClick={finish}
          className="absolute top-5 right-5 sm:top-7 sm:right-8 z-20 min-h-[44px] px-4 rounded-full border border-cream/25 text-xs uppercase tracking-[0.16em] font-semibold text-cream/85 hover:bg-saffron hover:text-aubergine hover:border-saffron transition-colors"
        >
          Skip
        </button>

        {/* Bottom-right 0-100% counter */}
        {!reducedMotion && (
          <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-10 font-serif text-3xl sm:text-4xl font-semibold text-saffron tabular-nums">
            {String(progress).padStart(2, '0')}%
          </div>
        )}

        {/* Bottom-left Shaffu Foods label */}
        <div className="absolute bottom-7 left-6 sm:bottom-9 sm:left-10 eyebrow-label text-cream/60">
          By Shaffu Foods
        </div>

        {/* Center stage */}
        <div className="relative flex flex-col items-center justify-center px-6 text-center max-w-xl">
          {phase === 1 && !reducedMotion && (
            <motion.div
              key="phase-1"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center"
            >
              {/* Steaming Curry Bowl SVG filling with Saffron curry */}
              <svg viewBox="0 0 180 170" className="w-40 h-40 sm:w-48 sm:h-48" aria-hidden="true">
                <defs>
                  <clipPath id="bowlFillClip">
                    <path d="M26 78 H154 C154 124 126 148 90 148 C54 148 26 124 26 78 Z" />
                  </clipPath>
                </defs>

                {/* Rising steam wisps */}
                <g opacity={Math.min(1, progress / 50)}>
                  <path
                    d="M66 64 C60 52 72 44 66 30"
                    stroke="#F5A524"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                    className="animate-steam-rise"
                  />
                  <path
                    d="M90 60 C83 45 97 37 90 22"
                    stroke="#FFF7E8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    className="animate-steam-rise"
                    style={{ animationDelay: '0.35s' }}
                  />
                  <path
                    d="M114 64 C108 52 120 44 114 30"
                    stroke="#F5A524"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                    className="animate-steam-rise"
                    style={{ animationDelay: '0.7s' }}
                  />
                </g>

                {/* Liquid Saffron fill rising with progress */}
                <g clipPath="url(#bowlFillClip)">
                  <rect
                    x="20"
                    y={148 - (progress / 100) * 74}
                    width="140"
                    height="82"
                    fill="#F5A524"
                  />
                  {/* Subtle cream swirl on top */}
                  <ellipse
                    cx="90"
                    cy={148 - (progress / 100) * 74 + 4}
                    rx="46"
                    ry="5"
                    fill="#FFF7E8"
                    opacity="0.4"
                  />
                </g>

                {/* Bowl outline */}
                <path
                  d="M26 78 H154 C154 124 126 148 90 148 C54 148 26 124 26 78 Z"
                  fill="none"
                  stroke="#FFF7E8"
                  strokeWidth="3"
                />
                <path d="M58 148 H122" stroke="#FFF7E8" strokeWidth="3.2" strokeLinecap="round" />
                <ellipse cx="90" cy="78" rx="64" ry="8" fill="none" stroke="#FFF7E8" strokeWidth="2.5" />
              </svg>
              <p className="mt-4 eyebrow-label text-saffron tracking-[0.22em]">
                Simmering Ghar Ka Swad
              </p>
            </motion.div>
          )}

          {phase >= 2 && !reducedMotion && (
            <motion.div
              key="phase-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              {/* Tearing pouch silhouette + spice/steam burst */}
              <div className="relative mb-5">
                <svg viewBox="0 0 120 110" className="w-24 h-24 sm:w-28 sm:h-28" aria-hidden="true">
                  {/* Tear strip lifting off */}
                  <motion.path
                    d="M28 24 L92 24 L92 14 C92 11 89 9 86 9 L34 9 C31 9 28 11 28 14 Z"
                    fill="#F5A524"
                    initial={{ x: 0, y: 0, rotate: 0 }}
                    animate={{ x: 18, y: -14, rotate: 16, opacity: 0.7 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                  />
                  {/* Pouch body */}
                  <path
                    d="M28 28 L92 28 L96 96 C96 101 92 104 87 104 L33 104 C28 104 24 101 24 96 Z"
                    fill="#18523F"
                    stroke="#FFF7E8"
                    strokeWidth="2.5"
                  />
                  <circle cx="60" cy="64" r="16" fill="#F5A524" opacity="0.22" />
                  <circle cx="60" cy="64" r="7" fill="#087443" />
                </svg>

                {/* Spice & steam burst dots */}
                {[
                  { x: -34, y: -26, color: '#F5A524', size: 6 },
                  { x: 0, y: -38, color: '#FFF7E8', size: 7 },
                  { x: 32, y: -28, color: '#D8432F', size: 6 },
                  { x: -20, y: -42, color: '#FFF7E8', size: 4 },
                  { x: 22, y: -44, color: '#F5A524', size: 5 },
                ].map((p, idx) => (
                  <motion.span
                    key={idx}
                    className="absolute left-1/2 top-5 rounded-full"
                    style={{ width: p.size, height: p.size, backgroundColor: p.color }}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                    animate={{ x: p.x, y: p.y, scale: 1.2, opacity: 0 }}
                    transition={{ duration: 0.85, ease: 'easeOut', delay: idx * 0.04 }}
                  />
                ))}
              </div>

              {/* Letter-by-letter Curriies4U reveal */}
              <div className="flex items-baseline justify-center font-serif text-4xl sm:text-6xl font-bold tracking-tight text-cream overflow-hidden">
                {brandLetters.map((char, idx) => (
                  <motion.span
                    key={idx}
                    className={idx >= 8 ? 'text-saffron italic' : 'text-cream'}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      delay: 0.05 * idx,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              <motion.p
                className="mt-3 text-base sm:text-lg text-sand font-medium tracking-wide"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
              >
                Ghar Ka Swad, Ready in Minutes.
              </motion.p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
