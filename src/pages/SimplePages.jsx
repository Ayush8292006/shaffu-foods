import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AboutSection, ContactSection } from '../components/sections/AboutAndContactSection';
import BusinessAndStatsSection from '../components/sections/BusinessAndStatsSection';
import WhereToBuySection from '../components/sections/WhereToBuySection';
import { SpiceCornerArt } from '../components/Decorations';
import SITE_CONFIG from '../config/siteConfig';

function PageHero({ eyebrow, title, accent, subtitle }) {
  return (
    <section className="relative bg-aubergine text-cream pt-[124px] pb-12 sm:pb-16 overflow-hidden">
      <SpiceCornerArt position="top-right" dark />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-label text-saffron mb-2">{eyebrow}</p>
        <h1 className="font-serif heading-section font-bold text-cream">
          {title} <span className="italic text-saffron font-medium">{accent}</span>
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base text-cream/80 mt-3 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Shaffu Foods • Brand Story"
        title="About"
        accent="Curriies4U"
        subtitle="Nutritious and delicious 100% vegetarian Indian heat-and-eat meals — delivering ghar ka swad without the wait."
      />
      <AboutSection />
      <WhereToBuySection />
    </main>
  );
}

export function BusinessPage() {
  return (
    <main>
      <PageHero
        eyebrow="Shaffu Foods • B2B & Trade"
        title="For"
        accent="Business"
        subtitle="Bulk & institutional supply, private label partnerships, and regional distribution for Curriies4U."
      />
      <BusinessAndStatsSection />
      <ContactSection />
    </main>
  );
}

export function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Shaffu Foods • Reach Us"
        title="Contact"
        accent="Curriies4U"
        subtitle="Call, WhatsApp, or write to our team for orders, store availability, and business enquiries."
      />
      <ContactSection />
    </main>
  );
}

const POLICY_TITLES = {
  'return-refund': 'Return & Refund Policy',
  shipping: 'Shipping Policy',
  terms: 'Terms & Conditions',
  privacy: 'Privacy Policy',
  'food-safety': 'Food Safety Information',
};

export function PolicyPage() {
  const { slug } = useParams();
  const title = POLICY_TITLES[slug] || 'Store Policy';

  return (
    <main className="bg-cream min-h-[75vh]">
      <PageHero
        eyebrow="Shaffu Foods • Curriies4U"
        title={title}
        accent=""
        subtitle="Placeholder policy page — replace with the official Shaffu Foods policy text before production launch."
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-5 text-aubergine/80 text-sm sm:text-base leading-relaxed">
        <p>
          This is a placeholder page for <strong>{title}</strong> for{' '}
          <strong>Curriies4U by {SITE_CONFIG.parentBrand}</strong>.
        </p>
        <p>
          For immediate assistance regarding orders, shipping, or product queries, please reach us
          at{' '}
          <a href={SITE_CONFIG.contact.phoneHref} className="font-bold text-aubergine underline">
            {SITE_CONFIG.contact.phone}
          </a>{' '}
          or on WhatsApp at{' '}
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-mint underline"
          >
            {SITE_CONFIG.contact.whatsappDisplay}
          </a>
          .
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-saffron text-aubergine font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
