import React from 'react';

const ITEMS = [
  'Dal Makhani',
  'Punjabi Rajma',
  'Hyderabadi Veg Biryani',
  'Dal Tadka',
  'Mutter Paneer',
  'Punjabi Chole',
  '100% Vegetarian',
  'Ready in 3 Minutes',
];

export default function MarqueeStrip() {
  return (
    <div
      aria-label="Curriies4U dishes marquee"
      className="bg-saffron text-aubergine border-y border-aubergine/15 py-3.5 overflow-hidden select-none"
    >
      <div className="marquee-track flex w-max animate-marquee-slow">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center font-serif font-bold text-base sm:text-lg tracking-tight px-4 sm:px-6"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="ml-8 sm:ml-12 w-2 h-2 rounded-full bg-aubergine/70"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
