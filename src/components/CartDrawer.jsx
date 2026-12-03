import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/productsData';
import SITE_CONFIG from '../config/siteConfig';
import SmartImage from './SmartImage';

export default function CartDrawer() {
  const { items, cartOpen, setCartOpen, updateQty, removeFromCart, clearCart, cartSubtotal } =
    useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      clearCart();
    }, 600);
  };

  const closeDrawer = () => {
    setCartOpen(false);
    setCheckedOut(false);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[80] bg-aubergine/60 backdrop-blur-sm"
          />
          <motion.aside
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[85] w-full max-w-md bg-cream text-aubergine shadow-warm-lg flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-aubergine/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-aubergine" />
                <h2 className="font-serif text-xl font-bold">Your Curriies4U Bag</h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-sand transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {checkedOut ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-mint/15 text-mint flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold">Prototype Order Noted!</h3>
                  <p className="text-sm text-aubergine/75 max-w-xs">
                    This is an interactive prototype cart. To place a live order right now, continue
                    on the official Shaffu Foods store or message us on WhatsApp.
                  </p>
                  <div className="flex flex-col gap-2.5 w-full max-w-xs pt-2">
                    <a
                      href={SITE_CONFIG.directShopUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-full bg-saffron text-aubergine font-bold text-sm"
                    >
                      Order on shaffufoods.in
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={SITE_CONFIG.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] inline-flex items-center justify-center rounded-full border border-aubergine/20 text-aubergine font-semibold text-sm hover:bg-sand"
                    >
                      Order via WhatsApp
                    </a>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-sand flex items-center justify-center text-aubergine/60">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="font-serif text-xl font-semibold">Your bag is empty</p>
                  <p className="text-sm text-aubergine/70 max-w-xs">
                    Add your favourite 300 g pouches, combos, or value packs to try the bag.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-3.5 p-3 rounded-2xl bg-sand/60 border border-aubergine/10"
                    >
                      <div className="w-16 h-20 rounded-xl bg-cream p-1.5 shrink-0 flex items-center justify-center">
                        <SmartImage
                          src={item.image?.src}
                          fallback={item.image?.fallback}
                          alt={item.name}
                          fit="contain"
                          transparent={item.image?.transparent}
                          wrapperClassName="w-full h-full"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif font-bold text-base leading-snug truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-aubergine/45 hover:text-tomato p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-aubergine/65">{item.packSize}</p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full bg-cream border border-aubergine/15">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 inline-flex items-center justify-center hover:text-tomato"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 inline-flex items-center justify-center hover:text-mint"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="font-bold text-sm">
                            {formatINR(item.mrp * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {!checkedOut && items.length > 0 && (
              <div className="p-5 border-t border-aubergine/10 bg-sand/50 space-y-3">
                <div className="flex items-center justify-between text-base">
                  <span className="font-medium text-aubergine/75">Subtotal</span>
                  <span className="font-serif text-2xl font-bold">{formatINR(cartSubtotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full min-h-[48px] rounded-full bg-saffron text-aubergine font-bold text-sm hover:bg-saffron-light transition-colors"
                >
                  Proceed to Prototype Checkout
                </button>
                <a
                  href={SITE_CONFIG.directShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-aubergine/20 text-aubergine font-semibold text-xs hover:bg-cream transition-colors"
                >
                  Or shop directly on shaffufoods.in
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
