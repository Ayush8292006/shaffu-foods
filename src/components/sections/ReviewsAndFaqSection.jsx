import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';
import SplitHeading from '../SplitHeading';
import { SpiceCornerArt } from '../Decorations';

export default function ReviewsAndFaqSection() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(SITE_CONFIG.faqs[0]?.id || null);

  const reviews = SITE_CONFIG.reviews;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setReviewIdx((prev) => (prev + 1) % reviews.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reviews.length]);

  const prevReview = () => setReviewIdx((i) => (i - 1 + reviews.length) % reviews.length);
  const nextReview = () => setReviewIdx((i) => (i + 1) % reviews.length);

  return (
    <>
      {/* REVIEWS CAROUSEL (Butter Sand) */}
      <section className="relative bg-sand text-aubergine py-16 sm:py-20 overflow-hidden border-b border-aubergine/10">
        <SpiceCornerArt position="top-right" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="eyebrow-label text-tomato mb-1.5">
                Community Notes • Editable Placeholders
              </p>
              <SplitHeading className="heading-section font-bold text-aubergine">
                Loved Around the <span className="italic font-medium text-tomato">Dinner Table.</span>
              </SplitHeading>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous review"
                className="min-w-[44px] min-h-[44px] rounded-full bg-cream border border-aubergine/15 inline-flex items-center justify-center hover:bg-aubergine hover:text-cream transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextReview}
                aria-label="Next review"
                className="min-w-[44px] min-h-[44px] rounded-full bg-cream border border-aubergine/15 inline-flex items-center justify-center hover:bg-aubergine hover:text-cream transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative rounded-[2rem] bg-cream border border-aubergine/10 p-6 sm:p-10 shadow-warm min-h-[220px] flex flex-col justify-between">
            <Quote className="w-9 h-9 text-saffron mb-4" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div
                key={reviews[reviewIdx].id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.35 }}
              >
                <p className="font-serif text-xl sm:text-2xl lg:text-[26px] text-aubergine leading-snug">
                  &ldquo;{reviews[reviewIdx].quote}&rdquo;
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-aubergine/10">
                  <div>
                    <p className="font-bold text-sm text-aubergine">{reviews[reviewIdx].name}</p>
                    <p className="text-xs text-aubergine/65">{reviews[reviewIdx].role}</p>
                  </div>
                  <span className="rounded-full bg-sand px-3.5 py-1 text-xs font-bold text-aubergine">
                    Dish: {reviews[reviewIdx].dish}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-2 mt-5">
            {reviews.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setReviewIdx(idx)}
                aria-label={`Show review ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === reviewIdx ? 'w-7 bg-aubergine' : 'w-2 bg-aubergine/25'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* REAL FAQ ACCORDION (Paneer Cream) */}
      <section id="faq" className="relative bg-cream text-aubergine py-16 sm:py-24 overflow-hidden">
        <SpiceCornerArt position="bottom-left" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="eyebrow-label text-mint mb-2">Questions &amp; Answers</p>
            <SplitHeading className="heading-section font-bold text-aubergine">
              Frequently Asked <span className="italic font-medium text-tomato">Questions.</span>
            </SplitHeading>
          </div>

          <div className="space-y-3">
            {SITE_CONFIG.faqs.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-sand/65 border border-aubergine/12 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-base sm:text-lg font-bold text-aubergine">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-aubergine shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-tomato' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-aubergine/80 leading-relaxed border-t border-aubergine/10 pt-3">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
