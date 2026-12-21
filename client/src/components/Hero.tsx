import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Clock, Gamepad2, ShoppingBag, Sparkles, Star, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenOrder: () => void;
  settings?: Record<string, string>;
}

export const Hero: React.FC<HeroProps> = ({ onOpenOrder, settings = {} }) => {
  const { lang, t } = useLanguage();

  const eyebrow =
    (lang === 'kn' ? settings.hero_eyebrow_kn : settings.hero_eyebrow_en) || t('heroEyebrow');
  const headline =
    (lang === 'kn' ? settings.hero_headline_kn : settings.hero_headline_en) || t('heroHeadline');
  const subheadline =
    (lang === 'kn' ? settings.hero_subheadline_kn : settings.hero_subheadline_en) || t('heroSubheadline');
  const rating = settings.rating || '4.7';
  const reviewCount = settings.review_count || '158';
  const priceRange = settings.price_range || '₹200–400';
  const openingHours =
    (lang === 'kn' ? settings.opening_hours_kn : settings.opening_hours_en) || 'Open Daily · Closes 10:00 PM';

  const featured1Name =
    (lang === 'kn' ? settings.hero_featured_1_name_kn : settings.hero_featured_1_name_en) ||
    (lang === 'kn' ? 'ಕೆಫೆ ಸ್ಪೆಷಲ್ ಗ್ರೇವಿ ಮೊಮೊಸ್' : 'Café Special Gravy Momos');
  const featured1Price = settings.hero_featured_1_price || '149';
  const featured2Name =
    (lang === 'kn' ? settings.hero_featured_2_name_kn : settings.hero_featured_2_name_en) ||
    (lang === 'kn' ? 'ಐಸ್ ಕ್ರೀಮ್ ಬ್ರೌನಿ ಸಿಜ್ಲರ್' : 'Ice Cream Brownie Sizzler');
  const featured2Price = settings.hero_featured_2_price || '179';

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#F5F8F3] bg-grain text-[#14261A]"
    >
      {/* Soft Botanical Blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#228B3B]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#F4C400]/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-wrap items-center gap-2.5"
          >
            <span className="px-3.5 py-1.5 rounded-full bg-[#143320] text-[#F4C400] text-[11px] font-bold tracking-[0.18em] uppercase">
              {eyebrow}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#143320]/12 text-[#14261A] text-xs font-semibold shadow-sm">
              <Star className="w-3.5 h-3.5 text-[#F4C400] fill-[#F4C400]" />
              {rating} ({reviewCount}) · {priceRange}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#14261A] leading-[1.08] tracking-tight"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-base sm:text-lg text-[#14261A]/75 max-w-xl leading-relaxed"
          >
            {subheadline}
          </motion.p>

          {/* Info Pills */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#143320]">
            <span className="inline-flex items-center gap-1.5 bg-[#EAF2E6] px-3.5 py-2 rounded-xl border border-[#228B3B]/20">
              <Clock className="w-3.5 h-3.5 text-[#228B3B]" />
              {openingHours}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#EAF2E6] px-3.5 py-2 rounded-xl border border-[#228B3B]/20">
              <Gamepad2 className="w-3.5 h-3.5 text-[#228B3B]" />
              {lang === 'kn' ? 'ಬೋರ್ಡ್ ಗೇಮ್ಸ್ & ಪಾರ್ಟಿ ಹಾಲ್' : 'Board Games · Party Hall'}
            </span>
          </div>

          {/* 3 Primary CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={() => scrollTo('menu')}
              className="group inline-flex items-center gap-2 bg-[#228B3B] hover:bg-[#1B702F] text-white font-semibold px-6 py-3.5 rounded-2xl shadow-lg shadow-[#228B3B]/25 transition-all cursor-pointer"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>{t('btnExploreMenu')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex items-center gap-2 bg-[#143320] hover:bg-[#0E2416] text-[#F4C400] font-semibold px-6 py-3.5 rounded-2xl shadow-md transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t('btnOrderNow')}</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('reserve')}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF2E6] border border-[#143320]/15 text-[#14261A] font-semibold px-5 py-3.5 rounded-2xl transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#228B3B]" />
              <span>{t('btnReserveTable')}</span>
            </button>
          </motion.div>
        </div>

        {/* Right Bento Photo Collage */}
        <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
          {/* Main Tall Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="col-span-7 rounded-3xl overflow-hidden bg-white border border-[#143320]/10 shadow-xl flex flex-col"
          >
            <div className="relative flex-1 min-h-[260px]">
              <img
                src="/images/clever-interior-2.jpg"
                alt="Clever Cafe Cozy Nature-Themed Interior"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#143320]/90 text-[#F4C400] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Dine-in · Drive-through · Delivery
              </span>
            </div>
            <div className="p-4 flex items-center justify-between bg-white">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#228B3B] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> {t('specialTag')}
                </div>
                <h3 className="font-display text-base font-bold text-[#14261A] mt-0.5">{featured1Name}</h3>
              </div>
              <span className="px-3 py-1 rounded-xl bg-[#EAF2E6] text-[#143320] font-bold text-sm">
                ₹{featured1Price}
              </span>
            </div>
          </motion.div>

          {/* Right Stacked 2 Cards */}
          <div className="col-span-5 flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="rounded-3xl overflow-hidden bg-white border border-[#143320]/10 shadow-lg flex-1 flex flex-col"
            >
              <img
                src="/images/food-desserts.jpg"
                alt={featured2Name}
                className="w-full h-36 object-cover"
              />
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#228B3B]">
                  {t('bestsellerTag')}
                </div>
                <div className="font-display text-sm font-bold text-[#14261A] leading-snug mt-0.5">
                  {featured2Name}
                </div>
                <div className="text-xs font-extrabold text-[#143320] mt-1">₹{featured2Price}</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="rounded-3xl bg-[#143320] text-white p-4 shadow-lg flex flex-col justify-between"
            >
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#F4C400]">
                3rd Floor Party Hall
              </div>
              <div className="font-display text-sm font-bold mt-1 leading-snug">
                {lang === 'kn' ? 'ಪ್ರೊಜೆಕ್ಟರ್ & ಸೌಂಡ್ ಸಿಸ್ಟಮ್' : 'Projector & Sound System Available'}
              </div>
              <button
                type="button"
                onClick={() => scrollTo('events')}
                className="mt-2.5 text-left text-xs font-semibold text-[#4ADE80] hover:underline cursor-pointer"
              >
                {lang === 'kn' ? 'ಬುಕ್ ಮಾಡಿ →' : 'Book Celebration →'}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
