import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';
import IMAGES from '../../config/images';
import SmartImage from '../SmartImage';
import SplitHeading from '../SplitHeading';
import { SpiceCornerArt, VegSymbol } from '../Decorations';

export function AboutSection() {
  return (
    <section id="about" className="relative bg-sand text-aubergine py-16 sm:py-24 overflow-hidden">
      <SpiceCornerArt position="top-right" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left imagery collage */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-3xl overflow-hidden shadow-warm-lg border border-aubergine/10 bg-cream">
              <SmartImage
                src={IMAGES.heroBanner.src}
                fallback={IMAGES.heroBanner.fallback}
                alt="Curriies4U by Shaffu Foods range of ready-to-eat vegetarian Indian meals"
                wrapperClassName="aspect-[16/10] w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-aubergine/10 shadow-warm">
                <SmartImage
                  src={IMAGES.about.facility1.src}
                  fallback={IMAGES.about.facility1.fallback}
                  alt="Shaffu Foods kitchen preparation placeholder"
                  wrapperClassName="aspect-[4/3] w-full"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-aubergine/10 shadow-warm">
                <SmartImage
                  src={IMAGES.about.team.src}
                  fallback={IMAGES.about.team.fallback}
                  alt="Warm Indian home-style meal table"
                  wrapperClassName="aspect-[4/3] w-full"
                />
              </div>
            </div>
          </div>

          {/* Right brand story */}
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow-label text-mint inline-flex items-center gap-2">
              <VegSymbol size={14} />
              <span>About Shaffu Foods</span>
            </p>
            <SplitHeading className="heading-section font-bold text-aubergine">
              Nutritious &amp; Delicious, <span className="italic font-medium text-tomato">Crafted With Care.</span>
            </SplitHeading>

            <div className="rounded-2xl bg-cream/90 border border-aubergine/10 p-5 space-y-2">
              <h3 className="font-serif text-lg font-bold text-aubergine">
                {SITE_CONFIG.aboutPlaceholders.founderTitle}
              </h3>
              <p className="text-sm text-aubergine/80 leading-relaxed">
                {SITE_CONFIG.aboutPlaceholders.founderText}
              </p>
            </div>

            <div className="rounded-2xl bg-cream/90 border border-aubergine/10 p-5 space-y-2">
              <h3 className="font-serif text-lg font-bold text-aubergine">
                {SITE_CONFIG.aboutPlaceholders.facilityTitle}
              </h3>
              <p className="text-sm text-aubergine/80 leading-relaxed">
                {SITE_CONFIG.aboutPlaceholders.facilityText}
              </p>
            </div>

            {/* Sister brand highlight: Tadka By Shaffu */}
            <div className="rounded-2xl bg-aubergine text-cream p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="eyebrow-label text-saffron mb-1">Fresh-Meal Sister Brand</p>
                <p className="font-serif text-xl font-bold">{SITE_CONFIG.sisterBrand.name}</p>
                <p className="text-xs text-cream/75 mt-0.5">{SITE_CONFIG.sisterBrand.description}</p>
              </div>
              <a
                href={SITE_CONFIG.sisterBrand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 min-h-[44px] px-5 rounded-full bg-saffron text-aubergine font-bold text-xs inline-flex items-center justify-center gap-1.5 hover:bg-saffron-light"
              >
                <span>Visit shaffufoods.in</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative bg-cream text-aubergine py-16 sm:py-24 overflow-hidden">
      <SpiceCornerArt position="bottom-right" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="eyebrow-label text-tomato mb-2">Contact Shaffu Foods</p>
          <SplitHeading className="heading-section font-bold text-aubergine">
            Say Hello or Place an <span className="italic font-medium text-tomato">Order.</span>
          </SplitHeading>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details + Map Placeholder */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-sand border border-aubergine/10 p-6 space-y-4">
              <h3 className="font-serif text-xl font-bold text-aubergine">Direct Channels</h3>

              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-cream border border-aubergine/10 hover:border-saffron transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-aubergine text-saffron inline-flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-bold text-aubergine/55">
                    Phone
                  </p>
                  <p className="font-bold text-sm">{SITE_CONFIG.contact.phone}</p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-cream border border-aubergine/10 hover:border-mint transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-mint text-white inline-flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-bold text-aubergine/55">
                    WhatsApp Orders
                  </p>
                  <p className="font-bold text-sm">{SITE_CONFIG.contact.whatsappDisplay}</p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-cream border border-aubergine/10 hover:border-tomato transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-tomato text-cream inline-flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-bold text-aubergine/55">
                    Instagram
                  </p>
                  <p className="font-bold text-sm">{SITE_CONFIG.contact.instagramHandle}</p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-cream border border-aubergine/10">
                <span className="w-10 h-10 rounded-xl bg-sand text-aubergine inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-bold text-aubergine/55">
                    Address (Placeholder)
                  </p>
                  <p className="text-xs text-aubergine/80 leading-relaxed">
                    {SITE_CONFIG.contact.addressPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Map Placeholder */}
            <div className="rounded-3xl bg-aubergine text-cream p-6 border border-aubergine/15 relative overflow-hidden">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="eyebrow-label text-saffron">Location Map Placeholder</span>
                <MapPin className="w-4 h-4 text-saffron" />
              </div>
              <p className="text-xs text-cream/75 leading-relaxed">
                Embed your Shaffu Foods Google Maps iframe here once the office/kitchen address is
                finalised.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-sand/75 border border-aubergine/12 p-6 sm:p-8 shadow-warm">
              {sent ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-mint/15 text-mint flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold">Message Sent!</h3>
                  <p className="text-sm text-aubergine/75 max-w-sm mx-auto">
                    Thanks for writing to Shaffu Foods. For an instant reply or quick order, you can
                    also message us directly on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', phone: '', email: '', message: '' });
                    }}
                    className="min-h-[44px] px-6 rounded-full bg-saffron text-aubergine font-bold text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-serif text-2xl font-bold text-aubergine mb-2">
                    Send an Enquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full min-h-[46px] rounded-xl bg-cream border border-aubergine/15 px-4 text-sm focus:outline-none focus:border-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full min-h-[46px] rounded-xl bg-cream border border-aubergine/15 px-4 text-sm focus:outline-none focus:border-saffron"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full min-h-[46px] rounded-xl bg-cream border border-aubergine/15 px-4 text-sm focus:outline-none focus:border-saffron"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      How can we help? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Ask about our 6 meals, combos, bulk orders, or store availability..."
                      className="w-full rounded-xl bg-cream border border-aubergine/15 p-4 text-sm focus:outline-none focus:border-saffron"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] px-8 rounded-full bg-saffron text-aubergine font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-saffron-light transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
