import React, { useState } from 'react';
import { motion } from 'framer-motion';
import IMAGES from '../config/images';

/* Authentic Indian 100% Veg symbol in Mint Chutney Green (#087443) */
export function VegSymbol({ size = 16, className = '' }) {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-[3px] border-[1.75px] border-mint bg-white ${className}`}
      style={{ width: size, height: size }}
      aria-label="100% Vegetarian"
      title="100% Vegetarian"
    >
      <span
        className="rounded-full bg-mint"
        style={{ width: Math.max(6, size * 0.46), height: Math.max(6, size * 0.46) }}
      />
    </span>
  );
}

/* Editable spice-level chillies that fill on view */
export function SpiceLevel({ level = 1, max = 3, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      aria-label={`Spice level ${level} of ${max} (editable)`}
      title="Editable spice level indicator"
    >
      {Array.from({ length: max }).map((_, idx) => {
        const active = idx < level;
        return (
          <motion.svg
            key={idx}
            viewBox="0 0 20 20"
            className="w-3.5 h-3.5"
            initial={{ scale: 0.7, opacity: 0.35 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: idx * 0.1, duration: 0.35, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <path
              d="M13.5 3.5c.8-1 2.2-1 2.8-.2-.8.6-1.3 1.4-1.4 2.4 1.2 2.4.7 6.3-1.9 8.9-2.5 2.5-6.1 3.3-8.6 1.8-.6-.4-.6-1.2.1-1.5 2.1-.8 4.1-2.2 5.4-4.1 1.4-2.1 1.9-4.5 1.8-6.4.6-.4 1.2-.7 1.8-.9z"
              fill={active ? '#D8432F' : 'rgba(43,19,52,0.18)'}
            />
            <path
              d="M13.3 3.7c-.2-.9-.7-1.6-1.5-2"
              stroke={active ? '#087443' : 'rgba(43,19,52,0.28)'}
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
            />
          </motion.svg>
        );
      })}
    </div>
  );
}

/* Animated rising steam wisps */
export function SteamSwirls({ className = '', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 80 44"
      fill="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M22 40C17 31 27 25 22 16C19 10 22 6 24 4"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        className="animate-steam-rise"
      />
      <path
        d="M40 42C34 31 46 24 40 13C37 7 40 4 42 2"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        className="animate-steam-rise"
        style={{ animationDelay: '0.6s' }}
      />
      <path
        d="M58 40C53 31 63 25 58 16C55 10 58 6 60 4"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        className="animate-steam-rise"
        style={{ animationDelay: '1.2s' }}
      />
    </svg>
  );
}

/* Subtle 6% opacity spice & steam corner line-art */
export function SpiceCornerArt({ position = 'top-right', dark = false, className = '' }) {
  const posClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4 -scale-x-100',
    'bottom-left': 'bottom-4 left-4 -scale-y-100',
    'bottom-right': 'bottom-4 right-4 scale-100',
  }[position];

  const stroke = dark ? '#FFF7E8' : '#0F3D2E';

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute w-32 h-32 md:w-44 md:h-44 opacity-[0.06] hidden sm:block ${posClasses} ${className}`}
    >
      {/* Star anise */}
      <g transform="translate(115 55)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M0 0 C5 -10 5 -22 0 -30 C-5 -22 -5 -10 0 0Z"
            stroke={stroke}
            strokeWidth="1.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4" stroke={stroke} strokeWidth="1.6" />
      </g>
      {/* Cardamom pods & steam swirl */}
      <path
        d="M28 140 C42 124 64 128 74 110 C84 92 70 76 84 62"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
      <ellipse
        cx="54"
        cy="132"
        rx="14"
        ry="7"
        transform="rotate(-28 54 132)"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path d="M44 137 L64 127" stroke={stroke} strokeWidth="1.2" />
      <circle cx="136" cy="128" r="10" stroke={stroke} strokeWidth="1.4" />
      <circle cx="152" cy="112" r="5" stroke={stroke} strokeWidth="1.4" />
    </svg>
  );
}

/* Rotating circular hero seal */
export function RotatingSeal({ className = '' }) {
  return (
    <div className={`relative w-24 h-24 md:w-28 md:h-28 select-none ${className}`}>
      <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id="sealCirclePath"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle cx="60" cy="60" r="56" fill="#F5A524" />
        <circle cx="60" cy="60" r="51" fill="none" stroke="#0F3D2E" strokeWidth="1.2" strokeDasharray="3 3" />
        <text
          fill="#0F3D2E"
          fontSize="9.8"
          fontWeight="700"
          letterSpacing="2.35"
          fontFamily="DM Sans, sans-serif"
        >
          <textPath href="#sealCirclePath" startOffset="0%">
            HEAT • EAT • ENJOY • 3 MINS •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full bg-aubergine text-cream flex flex-col items-center justify-center shadow-sm">
          <span className="text-[11px] font-bold leading-none">3m</span>
          <span className="text-[7px] uppercase tracking-wider text-saffron font-semibold">Veg</span>
        </div>
      </div>
    </div>
  );
}

/* Brand Logo using real logo.jpg with graceful serif wordmark fallback */
export function BrandLogo({ darkBg = false, compact = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed || !IMAGES.logo?.src) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-saffron" fill="none" aria-hidden="true">
          <path
            d="M8 19C6 15 10 13 8 9M13 19C11 15 15 13 13 9M18 19C16 15 20 13 18 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span
          className={`font-serif font-bold tracking-tight ${
            compact ? 'text-xl' : 'text-2xl'
          } ${darkBg ? 'text-cream' : 'text-aubergine'}`}
        >
          Curriies<span className="text-saffron italic">4U</span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full transition-all ${
        darkBg ? 'bg-white/95 px-2.5 py-1 shadow-sm' : 'bg-white/90 px-2.5 py-1 border border-aubergine/10'
      }`}
    >
      <img
        src={IMAGES.logo.src}
        alt="Curriies4U — Nutritious and Delicious"
        onError={() => setImgFailed(true)}
        className={`${compact ? 'h-7' : 'h-8 sm:h-9'} w-auto object-contain rounded-sm`}
      />
    </span>
  );
}
