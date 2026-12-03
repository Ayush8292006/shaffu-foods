import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { CartProvider, useCart } from './context/CartContext';
import OpeningSequence from './components/OpeningSequence';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { MobileBottomBar, FloatingWhatsApp } from './components/MobileBottomBar';
import CursorFollower from './components/CursorFollower';

import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ProductPage from './pages/ProductPage';
import { AboutPage, BusinessPage, ContactPage, PolicyPage } from './pages/SimplePages';

gsap.registerPlugin(ScrollTrigger);

function ToastNotification() {
  const { toast } = useCart();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-[95] rounded-full bg-aubergine text-cream border border-saffron/40 px-5 py-2.5 text-xs sm:text-sm font-bold shadow-warm-lg"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PageTransitionWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      {/* Subtle saffron circle wipe flash on route enter */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-[65] bg-saffron pointer-events-none"
        initial={{ clipPath: 'circle(95% at 50% 50%)', opacity: 0.9 }}
        animate={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0 }}
        transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      />
      {children}
    </motion.div>
  );
}

function AppShell() {
  const location = useLocation();
  const [introDone, setIntroDone] = useState(false);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Scroll to top on route change & refresh ScrollTrigger after fonts/layout settle
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 900);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [location.pathname, introDone]);

  return (
    <div className="relative min-h-screen flex flex-col bg-cream text-aubergine">
      <div className="paper-grain" aria-hidden="true" />
      <OpeningSequence onComplete={() => setIntroDone(true)} />
      <CursorFollower />
      <Navbar />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransitionWrapper>
                  <HomePage introDone={introDone} />
                </PageTransitionWrapper>
              }
            />
            <Route
              path="/menu"
              element={
                <PageTransitionWrapper>
                  <MenuPage />
                </PageTransitionWrapper>
              }
            />
            <Route
              path="/product/:slug"
              element={
                <PageTransitionWrapper>
                  <ProductPage />
                </PageTransitionWrapper>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransitionWrapper>
                  <AboutPage />
                </PageTransitionWrapper>
              }
            />
            <Route
              path="/business"
              element={
                <PageTransitionWrapper>
                  <BusinessPage />
                </PageTransitionWrapper>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransitionWrapper>
                  <ContactPage />
                </PageTransitionWrapper>
              }
            />
            <Route
              path="/policy/:slug"
              element={
                <PageTransitionWrapper>
                  <PolicyPage />
                </PageTransitionWrapper>
              }
            />
            <Route
              path="*"
              element={
                <PageTransitionWrapper>
                  <HomePage introDone={introDone} />
                </PageTransitionWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>

      <Footer />
      <CartDrawer />
      <MobileBottomBar />
      <FloatingWhatsApp />
      <ToastNotification />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </BrowserRouter>
  );
}
