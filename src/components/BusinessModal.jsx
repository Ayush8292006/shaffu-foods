import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Send } from 'lucide-react';

export default function BusinessModal({ open, onClose, defaultType = 'Bulk & Institutional Supply' }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    enquiryType: defaultType,
    quantity: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-aubergine/70 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="b2b-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.28 }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-cream text-aubergine p-6 sm:p-8 shadow-warm-lg border border-aubergine/10"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-sand"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-mint/15 text-mint flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-serif text-2xl font-bold">Enquiry Received!</h3>
                <p className="text-sm text-aubergine/75 max-w-sm mx-auto">
                  Thank you, {form.name || 'partner'}. The Shaffu Foods B2B team will review your{' '}
                  <strong>{form.enquiryType}</strong> request and reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="min-h-[44px] px-6 rounded-full bg-saffron text-aubergine font-bold text-sm"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow-label text-tomato mb-1">Shaffu Foods B2B</p>
                <h3 id="b2b-modal-title" className="font-serif text-2xl sm:text-3xl font-bold">
                  Request a Business Quote
                </h3>
                <p className="text-sm text-aubergine/70 mt-1.5 mb-5">
                  Tell us about your requirement for bulk supply, distribution, or private label.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full min-h-[44px] rounded-xl bg-white border border-aubergine/15 px-3.5 text-sm focus:outline-none focus:border-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Company / Institution *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company name"
                        className="w-full min-h-[44px] rounded-xl bg-white border border-aubergine/15 px-3.5 text-sm focus:outline-none focus:border-saffron"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Phone *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full min-h-[44px] rounded-xl bg-white border border-aubergine/15 px-3.5 text-sm focus:outline-none focus:border-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full min-h-[44px] rounded-xl bg-white border border-aubergine/15 px-3.5 text-sm focus:outline-none focus:border-saffron"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Enquiry Type
                      </label>
                      <select
                        value={form.enquiryType}
                        onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                        className="w-full min-h-[44px] rounded-xl bg-white border border-aubergine/15 px-3 text-sm focus:outline-none focus:border-saffron"
                      >
                        <option>Bulk &amp; Institutional Supply</option>
                        <option>Private Label</option>
                        <option>Distributors &amp; Retail</option>
                        <option>Corporate Gifting / Events</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                        Estimated Quantity
                      </label>
                      <input
                        type="text"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        placeholder="e.g. 500 pouches / month"
                        className="w-full min-h-[44px] rounded-xl bg-white border border-aubergine/15 px-3.5 text-sm focus:outline-none focus:border-saffron"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your preferred dishes, delivery city, or timeline..."
                      className="w-full rounded-xl bg-white border border-aubergine/15 p-3.5 text-sm focus:outline-none focus:border-saffron"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-saffron text-aubergine font-bold text-sm hover:bg-saffron-light transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Submit Business Enquiry
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
