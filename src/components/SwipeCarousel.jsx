import React, { useRef, useState, useEffect } from 'react';

export default function SwipeCarousel({
  children,
  itemCount,
  dotColor = 'dark',
  className = '',
  itemClassName = 'snap-carousel-item',
}) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => {
      const child = el.firstElementChild;
      if (!child) return;
      const step = child.getBoundingClientRect().width + 16;
      if (step <= 0) return;
      const idx = Math.round(el.scrollLeft / step);
      setActiveIndex(Math.min(Math.max(idx, 0), Math.max(0, itemCount - 1)));
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [itemCount]);

  const scrollTo = (idx) => {
    const el = scrollRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 16;
    el.scrollTo({ left: idx * step, behavior: 'smooth' });
  };

  const activeDot =
    dotColor === 'light'
      ? 'bg-saffron w-6'
      : dotColor === 'saffron'
      ? 'bg-aubergine w-6'
      : 'bg-aubergine w-6';
  const inactiveDot =
    dotColor === 'light'
      ? 'bg-cream/30 w-2'
      : dotColor === 'saffron'
      ? 'bg-aubergine/30 w-2'
      : 'bg-aubergine/20 w-2';

  return (
    <div className={className}>
      <div ref={scrollRef} className="snap-carousel no-scrollbar pb-2">
        {React.Children.map(children, (child, i) => (
          <div key={i} className={itemClassName}>
            {child}
          </div>
        ))}
      </div>

      {itemCount > 1 && (
        <div
          className="flex items-center justify-center gap-2 mt-4"
          role="tablist"
          aria-label="Carousel pagination"
        >
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-selected={activeIndex === idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx ? activeDot : inactiveDot
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
