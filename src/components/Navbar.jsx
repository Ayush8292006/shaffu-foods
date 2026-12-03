import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, ArrowUpRight, Phone } from 'lucide-react';
import SITE_CONFIG from '../config/siteConfig';
import { useCart } from '../context/CartContext';
import { BrandLogo } from './Decorations';

const NAV_LINKS = [
  { label: 'The Menu', to: '/menu', sectionId: 'menu' },
  { label: 'How It Works', to: '/#how-it-works', sectionId: 'how-it-works' },
  { label: 'Why Curriies4U', to: '/#why-curriies4u', sectionId: 'why-curriies4u' },
  { label: 'Where To Buy', to: '/#where-to-buy', sectionId: 'where-to-buy' },
  { label: 'For Business', to: '/business', sectionId: 'business' },
  { label: 'Contact', to: '/contact', sectionId: 'contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { cartCount, setCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (isHome) {
        const ids = ['menu', 'how-it-works', 'why-curriies4u', 'where-to-buy', 'business', 'contact'];
        let current = '';
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 160 && rect.bottom >= 140) {
              current = id;
              break;
            }
          }
        }
        setActiveSection(current);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, link) => {
    if (link.to.startsWith('/#')) {
      e.preventDefault();
      const targetId = link.to.replace('/#', '');
      setMobileOpen(false);
      if (pathname !== '/') {
        navigate('/');
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 350);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      setMobileOpen(false);
    }
  };

  const overDarkHero = isHome && !scrolled;

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Announcement Bar */}
      <div className="bg-aubergine text-saffron text-[11px] sm:text-xs font-medium tracking-wide py-2 px-3 text-center border-b border-cream/10">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 truncate">
          <span className="truncate">{SITE_CONFIG.announcementBar}</span>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        aria-label="Primary navigation"
        className={`transition-all duration-300 ${
          overDarkHero
            ? 'bg-aubergine/80 backdrop-blur-md text-cream border-b border-cream/10'
            : 'bg-cream/95 backdrop-blur-lg text-aubergine shadow-warm border-b border-aubergine/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-full">
            <BrandLogo darkBg={overDarkHero} />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                (link.to === pathname && !link.to.startsWith('/#')) ||
                (isHome && activeSection === link.sectionId);
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`relative py-2 text-sm font-semibold transition-colors ${
                    overDarkHero
                      ? 'text-cream/90 hover:text-saffron'
                      : 'text-aubergine/85 hover:text-aubergine'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-saffron"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className={`relative min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border transition-colors ${
                overDarkHero
                  ? 'border-cream/25 text-cream hover:bg-cream/10'
                  : 'border-aubergine/15 text-aubergine hover:bg-sand'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-tomato text-cream text-[11px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href={SITE_CONFIG.directShopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-saffron text-aubergine font-bold text-sm hover:bg-saffron-light transition-transform active:scale-[0.98] shadow-sm"
            >
              Buy Now
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border transition-colors ${
                overDarkHero
                  ? 'border-cream/25 text-cream hover:bg-cream/10'
                  : 'border-aubergine/15 text-aubergine hover:bg-sand'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Full-Screen Mobile Aubergine Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[96px] z-40 bg-aubergine text-cream flex flex-col justify-between p-6 pb-24 overflow-y-auto lg:hidden"
          >
            <div className="space-y-1.5 pt-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                >
                  <Link
                    to={link.to}
                    onClick={(e) => handleNavClick(e, link)}
                    className="flex items-center justify-between py-3.5 border-b border-cream/10 font-serif text-2xl font-semibold text-cream hover:text-saffron transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-5 h-5 text-saffron" />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.28 }}
              >
                <Link
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 border-b border-cream/10 font-serif text-2xl font-semibold text-cream hover:text-saffron transition-colors"
                >
                  <span>About Shaffu Foods</span>
                  <ArrowUpRight className="w-5 h-5 text-saffron" />
                </Link>
              </motion.div>
            </div>

            <div className="pt-8 space-y-4">
              <a
                href={SITE_CONFIG.directShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-saffron text-aubergine font-bold text-base"
              >
                Shop Direct on shaffufoods.in
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex items-center justify-between text-xs text-cream/70 pt-2">
                <a href={SITE_CONFIG.contact.phoneHref} className="inline-flex items-center gap-1.5 hover:text-saffron">
                  <Phone className="w-3.5 h-3.5" />
                  {SITE_CONFIG.contact.phone}
                </a>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-saffron"
                >
                  {SITE_CONFIG.contact.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
