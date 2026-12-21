import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import type { Category, MenuItem } from '../types';

interface Props {
  categories: Category[];
  allItems: MenuItem[];
}

export const CartDrawer: React.FC<Props> = ({ categories, allItems }) => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateQuantity,
    removeItem,
    clearCart,
    addItem,
    subtotal,
  } = useCart();
  const { lang, t } = useLanguage();

  // Smart recommendation: if cart has food (pasta/pizza/wraps/noodles) but no drink or dessert, suggest one!
  const upsellItems = useMemo(() => {
    if (items.length === 0) return [];
    const bevCatIds = new Set(
      categories
        .filter((c) => ['mocktails', 'milkshakes', 'frappe', 'coffee-beverages', 'desserts'].includes(c.slug))
        .map((c) => c.id)
    );
    const hasBev = items.some((i) => bevCatIds.has(i.category_id));
    if (hasBev) return [];
    return allItems.filter((i) => bevCatIds.has(i.category_id) && i.is_bestseller).slice(0, 2);
  }, [items, categories, allItems]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#151E19] text-[#F7FAF6] border-l border-[#F7FAF6]/15 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-[#F7FAF6]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#2E9E4B]" />
                <h2 className="font-display text-xl font-bold">{t('cartTitle')}</h2>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-[#F7FAF6]/50 hover:text-red-400 px-2 py-1 cursor-pointer"
                  >
                    {t('clearCart')}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-[#F7FAF6]/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                  <div className="w-16 h-16 rounded-full bg-[#F7FAF6]/5 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-8 h-8 text-[#2E9E4B]/70" />
                  </div>
                  <div className="font-display text-lg font-semibold">{t('cartEmpty')}</div>
                  <p className="text-xs text-[#F7FAF6]/60 mt-1.5 max-w-xs">{t('cartEmptyHint')}</p>
                </div>
              ) : (
                <>
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-2xl bg-[#1E2A23] border border-[#F7FAF6]/10 p-3.5 flex items-center gap-3.5"
                    >
                      <img
                        src={item.image_url}
                        alt={lang === 'kn' ? item.name_kn : item.name_en}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold truncate">
                          {lang === 'kn' ? item.name_kn : item.name_en}
                        </div>
                        {item.size_label_en && (
                          <div className="text-[11px] text-[#F4C400]">
                            {lang === 'kn' ? item.size_label_kn : item.size_label_en}
                          </div>
                        )}
                        <div className="text-xs text-[#F7FAF6]/70 mt-0.5">
                          ₹{item.unit_price} × {item.quantity} ={' '}
                          <span className="font-bold text-[#F7FAF6]">
                            ₹{item.unit_price * item.quantity}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center bg-[#151E19] rounded-lg border border-[#F7FAF6]/10">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="p-1.5 hover:text-[#2E9E4B] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold px-1.5">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="p-1.5 hover:text-[#2E9E4B] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="p-1.5 text-[#F7FAF6]/40 hover:text-red-400 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Smart Recommendation */}
                  {upsellItems.length > 0 && (
                    <div className="pt-3 border-t border-[#F7FAF6]/10">
                      <div className="text-[11px] uppercase tracking-wider text-[#F4C400] font-semibold mb-2.5">
                        {t('smartRecBev')}
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {upsellItems.map((u) => (
                          <div
                            key={u.id}
                            className="rounded-xl bg-[#1E2A23] border border-[#F7FAF6]/10 p-2.5 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-medium truncate">
                                {lang === 'kn' ? u.name_kn : u.name_en}
                              </div>
                              <div className="text-[11px] text-[#F4C400] font-bold">₹{u.price_min}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addItem(u, u.sizes[0])}
                              className="w-7 h-7 rounded-full bg-[#2E9E4B] text-white flex items-center justify-center shrink-0 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-[#F7FAF6]/10 bg-[#151E19] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#F7FAF6]/70">
                    <span>{t('subtotal')}</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#F7FAF6]">
                    <span>{t('total')}</span>
                    <span className="text-[#F4C400]">₹{subtotal}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full py-3.5 rounded-full bg-[#2E9E4B] hover:bg-[#24823C] text-white font-semibold shadow-lg transition-colors cursor-pointer"
                >
                  {t('proceedCheckout')}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
