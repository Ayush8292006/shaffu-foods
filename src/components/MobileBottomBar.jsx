import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UtensilsCrossed, ShoppingBag, MessageCircle } from 'lucide-react';
import SITE_CONFIG from '../config/siteConfig';

export function MobileBottomBar() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Mobile quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-aubergine text-cream border-t border-cream/20 shadow-[0_-8px_24px_rgba(43,19,52,0.35)] px-3 py-2"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <Link
          to="/menu"
          className={`min-h-[44px] rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold transition-colors ${
            pathname === '/menu'
              ? 'bg-cream/15 text-saffron'
              : 'text-cream/90 hover:bg-cream/10'
          }`}
        >
          <UtensilsCrossed className="w-4 h-4 text-saffron" />
          <span>Menu</span>
        </Link>

        <a
          href={SITE_CONFIG.directShopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] rounded-xl bg-saffron text-aubergine flex items-center justify-center gap-1.5 text-xs font-bold shadow-sm active:scale-[0.98]"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Buy Now</span>
        </a>

        <a
          href={SITE_CONFIG.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] rounded-xl bg-mint text-white flex items-center justify-center gap-1.5 text-xs font-bold active:scale-[0.98]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_CONFIG.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order Curriies4U on WhatsApp"
      title="Order Curriies4U on WhatsApp"
      className="hidden md:inline-flex fixed bottom-5 right-5 z-40 items-center justify-center w-12 h-12 rounded-full bg-mint text-white shadow-warm-lg hover:bg-mint-light transition-transform hover:scale-105"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
