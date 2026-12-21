import React from 'react';
import { motion } from 'framer-motion';
import { Flame, History, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import type { ComboOffer, MenuItem, PromoBanner } from '../types';

interface Props {
  items: MenuItem[];
  combos: ComboOffer[];
  banners: PromoBanner[];
  onSelectItem: (item: MenuItem) => void;
}

export const BestsellersAndPromos: React.FC<Props> = ({ items, combos, banners, onSelectItem }) => {
  const { lang, t } = useLanguage();
  const { addItem, pastOrders, loadPastOrder, clearPastOrders } = useCart();

  const bestsellers = items.filter((i) => i.is_bestseller || i.is_special).slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-[#143320] text-[#F7FAF6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Promotional Banners */}
        {banners.length > 0 && (
          <div className="grid gap-4">
            {banners.map((b) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl bg-[#0E2416] border border-[#F4C400]/35 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl"
              >
                <div>
                  {(lang === 'kn' ? b.badge_kn : b.badge_en) && (
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F4C400] text-[#14261A] text-[11px] font-extrabold uppercase tracking-wider mb-2">
                      {lang === 'kn' ? b.badge_kn : b.badge_en}
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-bold text-white">
                    {lang === 'kn' ? b.title_kn : b.title_en}
                  </h3>
                  {(lang === 'kn' ? b.subtitle_kn : b.subtitle_en) && (
                    <p className="text-sm text-[#F7FAF6]/80 mt-1">
                      {lang === 'kn' ? b.subtitle_kn : b.subtitle_en}
                    </p>
                  )}
                </div>
                <a
                  href={b.cta_link || '#menu'}
                  className="shrink-0 px-6 py-3 rounded-2xl bg-[#228B3B] hover:bg-[#1B702F] text-white text-sm font-semibold transition-colors shadow-lg"
                >
                  {lang === 'kn' ? b.cta_text_kn : b.cta_text_en}
                </a>
              </motion.div>
            ))}
          </div>
        )}

        {/* Order Again */}
        {pastOrders.length > 0 && (
          <div className="rounded-3xl bg-[#0E2416] border border-white/10 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#228B3B]/20 text-[#4ADE80] flex items-center justify-center">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{t('orderAgainTitle')}</h3>
                  <p className="text-xs text-white/65">{t('orderAgainSubtitle')}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={clearPastOrders}
                className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-red-300 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t('clearHistoryBtn')}</span>
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pastOrders.map((ord) => (
                <div
                  key={ord.order_code}
                  className="rounded-2xl bg-[#143320] border border-white/10 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#F4C400] font-semibold">
                      <span>{ord.order_code}</span>
                      <span>₹{ord.total}</span>
                    </div>
                    <div className="text-xs text-white/80 mt-1.5 line-clamp-2">
                      {ord.items.map((it) => `${it.quantity}× ${lang === 'kn' ? it.name_kn : it.name_en}`).join(', ')}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadPastOrder(ord)}
                    className="w-full py-2 rounded-xl bg-[#228B3B] hover:bg-[#1B702F] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {t('repeatOrderBtn')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bestsellers Horizontal Showcase */}
        {bestsellers.length > 0 && (
          <div>
            <div className="flex items-end justify-between gap-4 mb-7">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F4C400]">
                  <Flame className="w-4 h-4" />
                  {t('bestsellerTag')}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
                  {t('bestsellersTitle')}
                </h2>
                <p className="text-sm text-white/75 mt-1">{t('bestsellersSubtitle')}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {bestsellers.map((item, idx) => {
                const defaultSize = item.sizes?.[0];
                const displayPrice = defaultSize ? defaultSize.price : item.price_min;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    className="group rounded-3xl overflow-hidden bg-white text-[#14261A] shadow-xl flex flex-col"
                  >
                    <div
                      onClick={() => onSelectItem(item)}
                      className="relative h-44 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={item.image_url || '/images/food-pasta.jpg'}
                        alt={lang === 'kn' ? item.name_kn : item.name_en}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex gap-1.5">
                        {item.is_special && (
                          <span className="px-2.5 py-1 rounded-full bg-[#143320] text-[#F4C400] text-[10px] font-bold uppercase tracking-wider">
                            {t('specialTag')}
                          </span>
                        )}
                        {item.is_bestseller && (
                          <span className="px-2.5 py-1 rounded-full bg-[#228B3B] text-white text-[10px] font-bold uppercase tracking-wider">
                            {t('bestsellerTag')}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div onClick={() => onSelectItem(item)} className="cursor-pointer">
                        <h3 className="font-display text-lg font-bold text-[#14261A] leading-snug">
                          {lang === 'kn' ? item.name_kn : item.name_en}
                        </h3>
                        <p className="text-xs text-[#14261A]/65 mt-1 line-clamp-2">
                          {lang === 'kn' ? item.description_kn : item.description_en}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#143320]/10">
                        <span className="text-lg font-extrabold text-[#143320]">
                          ₹{displayPrice}
                          {item.price_max ? `–₹${item.price_max}` : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => addItem(item, defaultSize)}
                          className="inline-flex items-center gap-1.5 bg-[#228B3B] hover:bg-[#1B702F] text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t('addToCart')}</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Curated Combos */}
        {combos.length > 0 && (
          <div>
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F4C400]">
                <Sparkles className="w-4 h-4" />
                {t('combosTitle')}
              </span>
              <p className="text-sm text-white/75 mt-1">{t('combosSubtitle')}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {combos.map((combo) => (
                <div
                  key={combo.id}
                  className="rounded-3xl bg-[#0E2416] border border-[#F4C400]/25 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-white">
                        {lang === 'kn' ? combo.title_kn : combo.title_en}
                      </h3>
                      <span className="text-lg font-extrabold text-[#F4C400] shrink-0">₹{combo.price}</span>
                    </div>
                    <p className="text-xs text-[#4ADE80] font-semibold">
                      {lang === 'kn' ? combo.items_text_kn : combo.items_text_en}
                    </p>
                    <p className="text-xs text-white/70">
                      {lang === 'kn' ? combo.description_kn : combo.description_en}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: 90000 + combo.id,
                        category_id: 0,
                        name_en: combo.title_en,
                        name_kn: combo.title_kn,
                        description_en: combo.description_en,
                        description_kn: combo.description_kn,
                        price_min: combo.price,
                        price_max: null,
                        sizes: [],
                        image_url: combo.image_url || '/images/hero-feast.jpg',
                        is_veg: true,
                        is_bestseller: false,
                        is_special: false,
                        is_available: true,
                        sort_order: 0,
                      })
                    }
                    className="w-full py-2.5 rounded-xl bg-[#F4C400] hover:bg-[#e0b400] text-[#14261A] text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    {t('addToCart')} • ₹{combo.price}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
