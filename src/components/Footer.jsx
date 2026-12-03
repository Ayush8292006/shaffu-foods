import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import SITE_CONFIG from '../config/siteConfig';
import { BrandLogo, SpiceCornerArt, VegSymbol } from './Decorations';

export default function Footer() {
  return (
    <footer className="relative bg-aubergine text-cream overflow-hidden pt-16 pb-28 md:pb-12">
      <SpiceCornerArt position="top-right" dark />
      <SpiceCornerArt position="bottom-left" dark />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo darkBg />
            </Link>
            <p className="text-cream/80 text-sm leading-relaxed max-w-sm">
              <strong className="text-saffron font-semibold">Curriies4U</strong> — Nutritious and
              Delicious 100% vegetarian Indian heat-and-eat meals by{' '}
              <strong className="text-cream">{SITE_CONFIG.parentBrand}</strong>. Ghar ka swad
              without the wait.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1.5 text-xs text-cream/90">
              <VegSymbol size={14} />
              <span>100% Vegetarian • No Palm Oil • No Added Preservatives</span>
            </div>
            <div className="pt-2 text-xs text-cream/70">
              Also from Shaffu Foods:{' '}
              <a
                href={SITE_CONFIG.sisterBrand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-saffron underline underline-offset-4 hover:text-saffron-light inline-flex items-center gap-0.5 font-semibold"
              >
                {SITE_CONFIG.sisterBrand.name}
                <ArrowUpRight className="w-3 h-3" />
              </a>{' '}
              (fresh-meal sister brand)
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="eyebrow-label text-saffron">Explore</h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link to="/menu" className="hover:text-saffron transition-colors">
                  The Menu &amp; Combos
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-saffron transition-colors">
                  About Shaffu Foods
                </Link>
              </li>
              <li>
                <Link to="/business" className="hover:text-saffron transition-colors">
                  For Business &amp; Bulk
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-saffron transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="eyebrow-label text-saffron">Policies</h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              {SITE_CONFIG.footerPolicies.map((pol) => (
                <li key={pol.path}>
                  <Link to={pol.path} className="hover:text-saffron transition-colors">
                    {pol.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="eyebrow-label text-saffron">Reach Shaffu Foods</h3>
            <div className="space-y-2.5 text-sm text-cream/80">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-saffron transition-colors"
              >
                <Phone className="w-4 h-4 text-saffron shrink-0" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-saffron transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-saffron shrink-0" />
                <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-saffron transition-colors"
              >
                <Instagram className="w-4 h-4 text-saffron shrink-0" />
                <span>{SITE_CONFIG.contact.instagramHandle}</span>
              </a>
            </div>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.directShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-saffron text-aubergine font-bold text-sm hover:bg-saffron-light transition-colors"
              >
                Shop on shaffufoods.in
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <p>© 2026 Curriies4U by Shaffu Foods. All rights reserved.</p>
          <p>100% Vegetarian • No Palm Oil • No Added Preservatives • Ready in about 3 minutes</p>
        </div>
      </div>
    </footer>
  );
}
