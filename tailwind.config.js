/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Deep Cardamom / Royal Spice Green (replaces purple across dark sections, headings & footer)
        aubergine: {
          DEFAULT: '#0F3D2E',
          light: '#18523F',
          dark: '#09271D',
          muted: '#2D6250',
        },
        saffron: {
          DEFAULT: '#F5A524',
          light: '#F8BC57',
          dark: '#D98B12',
        },
        cream: {
          DEFAULT: '#FFF7E8',
          warm: '#FFF1D6',
        },
        tomato: {
          DEFAULT: '#D8432F',
          light: '#E95F4C',
          dark: '#B53120',
        },
        mint: {
          DEFAULT: '#087443',
          light: '#129459',
        },
        sand: {
          DEFAULT: '#FBE9C6',
          dark: '#F3D9A6',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 12px 32px -8px rgba(15, 61, 46, 0.14)',
        'warm-lg': '0 24px 54px -14px rgba(15, 61, 46, 0.22)',
        pouch: '0 22px 36px -12px rgba(15, 61, 46, 0.26)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'marquee-slow': 'marquee 34s linear infinite',
        'steam-rise': 'steamRise 3.2s ease-in-out infinite',
        'float-gentle': 'floatGentle 4.5s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        steamRise: {
          '0%': { transform: 'translateY(6px) scale(0.92)', opacity: '0' },
          '40%': { opacity: '0.65' },
          '100%': { transform: 'translateY(-18px) scale(1.08)', opacity: '0' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
