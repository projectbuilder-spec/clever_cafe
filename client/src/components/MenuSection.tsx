import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Search, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import type { Category, MenuItem, SizeOption } from '../types';

interface Props {
  categories: Category[];
  items: MenuItem[];
  selectedItem: MenuItem | null;
  onSelectItem: (item: MenuItem | null) => void;
}

export const MenuSection: React.FC<Props> = ({
  categories,
  items,
  selectedItem,
  onSelectItem,
}) => {
  const { lang, t } = useLanguage();
  const { items: cartItems, addItem, updateQuantity } = useCart();
  const [activeCat, setActiveCat] = useState<number | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<Record<number, SizeOption>>({});

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCat !== 'all' && item.category_id !== activeCat) return false;
      if (!q) return true;
      return (
        item.name_en.toLowerCase().includes(q) ||
        item.name_kn.toLowerCase().includes(q) ||
        item.description_en.toLowerCase().includes(q)
      );
    });
  }, [items, activeCat, search]);

  const getChosenSize = (item: MenuItem): SizeOption | undefined => {
    if (!item.sizes || item.sizes.length === 0) return undefined;
    return selectedSizes[item.id] ?? item.sizes[0];
  };

  const getCartQty = (item: MenuItem, size?: SizeOption): number => {
    const key = `${item.id}-${size?.label_en || 'std'}`;
    return cartItems.find((c) => c.key === key)?.quantity ?? 0;
  };

  const smartRecommendations = useMemo(() => {
    if (!selectedItem) return [];
    const selectedCat = categories.find((c) => c.id === selectedItem.category_id);
    const isFood = ['momos', 'pasta-chinese', 'pizza-rolls', 'rice-bowls-paratha', 'twisto'].includes(
      selectedCat?.slug || ''
    );
    const targetSlugs = isFood
      ? ['mojito-icetea', 'frappes-shakes', 'hot-beverages', 'sundae-desserts']
      : ['momos', 'pasta-chinese', 'sundae-desserts'];
    const targetCatIds = new Set(categories.filter((c) => targetSlugs.includes(c.slug)).map((c) => c.id));
    return items.filter((i) => targetCatIds.has(i.category_id) && i.id !== selectedItem.id).slice(0, 3);
  }, [selectedItem, categories, items]);

  return (
    <section id="menu" className="py-20 bg-[#F5F8F3] text-[#14261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#228B3B]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#228B3B]" />
              {t('vegLabel')}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#14261A] mt-1">
              {t('menuTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#14261A]/70 mt-1.5">{t('menuSubtitle')}</p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#14261A]/45 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#143320]/15 text-sm text-[#14261A] placeholder:text-[#14261A]/45 focus:outline-none focus:border-[#228B3B] shadow-sm"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
          <button
            type="button"
            onClick={() => setActiveCat('all')}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeCat === 'all'
                ? 'bg-[#143320] text-[#F4C400] shadow-md'
                : 'bg-white text-[#14261A]/80 border border-[#143320]/12 hover:bg-[#EAF2E6]'
            }`}
          >
            {t('allCategories')} ({items.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCat === cat.id
                  ? 'bg-[#143320] text-[#F4C400] shadow-md'
                  : 'bg-white text-[#14261A]/80 border border-[#143320]/12 hover:bg-[#EAF2E6]'
              }`}
            >
              {lang === 'kn' ? cat.name_kn : cat.name_en}
            </button>
          ))}
        </div>

        {/* Compact 2-Column Bistro Menu Grid */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
          {filteredItems.map((item) => {
            const chosenSize = getChosenSize(item);
            const activePrice = chosenSize ? chosenSize.price : item.price_min;
            const qty = getCartQty(item, chosenSize);
            const cartKey = `${item.id}-${chosenSize?.label_en || 'std'}`;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="group rounded-2xl bg-white border border-[#143320]/10 p-3.5 sm:p-4 flex gap-4 items-center shadow-sm hover:shadow-md hover:border-[#228B3B]/35 transition-all"
              >
                <div
                  onClick={() => onSelectItem(item)}
                  className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 cursor-pointer bg-[#EAF2E6]"
                >
                  <img
                    src={item.image_url || '/images/food-pasta.jpg'}
                    alt={lang === 'kn' ? item.name_kn : item.name_en}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {(item.is_bestseller || item.is_special) && (
                    <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-md bg-[#143320]/90 text-[#F4C400] text-[9px] font-bold uppercase">
                      {item.is_special ? t('specialTag') : t('bestsellerTag')}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        onClick={() => onSelectItem(item)}
                        className="font-display text-base sm:text-lg font-bold text-[#14261A] leading-snug cursor-pointer hover:text-[#228B3B] transition-colors"
                      >
                        {lang === 'kn' ? item.name_kn : item.name_en}
                      </h3>
                      <span className="text-base font-extrabold text-[#143320] shrink-0">
                        ₹{activePrice}
                      </span>
                    </div>
                    <p className="text-xs text-[#14261A]/65 mt-1 line-clamp-2">
                      {lang === 'kn' ? item.description_kn : item.description_en}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {item.sizes && item.sizes.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {item.sizes.map((sz) => {
                          const isSelected = chosenSize?.label_en === sz.label_en;
                          return (
                            <button
                              key={sz.label_en}
                              type="button"
                              onClick={() => setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))}
                              className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold border cursor-pointer ${
                                isSelected
                                  ? 'bg-[#143320] text-[#F4C400] border-[#143320]'
                                  : 'bg-[#F5F8F3] text-[#14261A]/75 border-[#143320]/15'
                              }`}
                            >
                              {lang === 'kn' ? sz.label_kn : sz.label_en}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <span className="text-[11px] font-medium text-[#228B3B]">● Pure Veg</span>
                    )}

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addItem(item, chosenSize)}
                        className="inline-flex items-center gap-1 bg-[#228B3B] hover:bg-[#1B702F] text-white text-xs font-bold px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t('addToCart')}</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 bg-[#143320] text-white rounded-xl px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(cartKey, qty - 1)}
                          className="p-0.5 hover:text-[#F4C400] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold min-w-[16px] text-center">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(cartKey, qty + 1)}
                          className="p-0.5 hover:text-[#F4C400] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Item Detail Modal with Smart Pairing */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => onSelectItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#14261A] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#143320]/15"
            >
              <div className="relative h-56">
                <img
                  src={selectedItem.image_url || '/images/food-pasta.jpg'}
                  alt={lang === 'kn' ? selectedItem.name_kn : selectedItem.name_en}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onSelectItem(null)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#14261A] shadow-md cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold">
                    {lang === 'kn' ? selectedItem.name_kn : selectedItem.name_en}
                  </h3>
                  <span className="text-xl font-extrabold text-[#228B3B]">
                    ₹{getChosenSize(selectedItem)?.price ?? selectedItem.price_min}
                  </span>
                </div>
                <p className="text-sm text-[#14261A]/75">
                  {lang === 'kn' ? selectedItem.description_kn : selectedItem.description_en}
                </p>

                {smartRecommendations.length > 0 && (
                  <div className="pt-3 border-t border-[#143320]/10">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#228B3B] flex items-center gap-1.5 mb-2.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t('smartRecTitle')}
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {smartRecommendations.map((rec) => (
                        <button
                          key={rec.id}
                          type="button"
                          onClick={() => addItem(rec, rec.sizes?.[0])}
                          className="text-left p-2 rounded-xl bg-[#F5F8F3] hover:bg-[#EAF2E6] border border-[#143320]/10 cursor-pointer"
                        >
                          <div className="text-[11px] font-bold truncate">
                            {lang === 'kn' ? rec.name_kn : rec.name_en}
                          </div>
                          <div className="text-[11px] text-[#228B3B] font-extrabold mt-0.5">
                            + ₹{rec.price_min}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    const sz = getChosenSize(selectedItem);
                    addItem(selectedItem, sz);
                    onSelectItem(null);
                  }}
                  className="w-full py-3 rounded-2xl bg-[#228B3B] hover:bg-[#1B702F] text-white font-bold text-sm cursor-pointer"
                >
                  {t('addToCart')} • ₹{getChosenSize(selectedItem)?.price ?? selectedItem.price_min}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
