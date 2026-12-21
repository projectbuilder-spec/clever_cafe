import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, MessageCircle, Navigation, Phone, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ReviewItem } from '../types';

interface Props {
  reviews: ReviewItem[];
  settings: Record<string, string>;
}

const GALLERY_IMAGES = [
  { src: '/images/clever-aesthetic-seating.webp', alt: 'Clever Cafe aesthetic botanical seating & hanging greenery' },
  { src: '/images/clever-interior-2.jpg', alt: 'Clever Cafe Shivamogga nature-themed hanging greenery & seating' },
  { src: '/images/clever-exterior.jpg', alt: 'Clever Cafe storefront at Hudco Circle, Vinoba Nagara, Shivamogga' },
  { src: '/images/clever-mural-entrance.webp', alt: 'Clever Cafe Meet & Eat entrance and hand-painted wall mural' },
  { src: '/images/clever-smoothie-bowl.webp', alt: 'Healthy breakfast smoothie bowl at Clever Cafe' },
  { src: '/images/clever-panda-mirror.webp', alt: 'Clever Cafe signature Panda LED mirror corner' },
  { src: '/images/clever-food-wall.webp', alt: 'Clever Cafe food gallery wall and greenery' },
  { src: '/images/clever-interior-1.jpg', alt: 'Clever Cafe cozy green wall and warm pendant lighting' },
];

export const GalleryReviewsLocation: React.FC<Props> = ({ reviews, settings }) => {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const whatsappNumber = settings.whatsapp_number || '916360938367';
  const phoneDisplay = settings.phone_display || '+91 63609 38367';
  const phoneTel = settings.phone_tel || '+916360938367';
  const addressLine1 =
    settings.address_line1 || 'Hudco Circle, 100 Feet Rd, near Kariyappa Building, Adarsh Layout,';
  const addressLine2 = settings.address_line2 || 'Vinoba Nagara, Shivamogga, Karnataka – 577204';
  const plusCode = settings.plus_code || 'WHX3+XM Shivamogga, Karnataka';
  const ratingValue = settings.rating || '4.7';
  const reviewCount = settings.review_count || '158';
  const cafeName = (lang === 'kn' ? settings.cafe_name_kn : settings.cafe_name_en) || t('brandName');
  const tagline = (lang === 'kn' ? settings.tagline_kn : settings.tagline_en) || t('tagline');
  const openingHours =
    lang === 'kn'
      ? settings.opening_hours_kn || 'ಪ್ರತಿದಿನ ತೆರೆದಿರುತ್ತದೆ · ರಾತ್ರಿ 10:00 ರವರೆಗೆ'
      : settings.opening_hours_en || 'Open Daily · Closes 10:00 PM';

  const mapsQuery = encodeURIComponent(`${cafeName}, ${addressLine1} ${addressLine2}`);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const resp = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer_name: name, rating, comment }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Could not submit review');
      setSubmitted(true);
      setName('');
      setComment('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Gallery */}
      <section id="gallery" className="py-20 bg-[#F5F8F3] text-[#14261A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#228B3B]">
              @clevercafe.shivamogga
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold mt-1">{t('galleryTitle')}</h2>
            <p className="text-sm sm:text-base text-[#14261A]/70 mt-2">{t('gallerySubtitle')}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`group relative rounded-3xl overflow-hidden shadow-md border border-[#143320]/10 bg-white ${
                  i === 0 ? 'col-span-2 md:col-span-1 h-56 sm:h-72' : 'h-48 sm:h-72'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Reviews */}
      <section className="py-20 bg-white text-[#14261A] border-t border-[#143320]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                {lang === 'kn'
                  ? `ಅತಿಥಿಗಳ ಅನುಭವಗಳು · ${ratingValue} ★ (${reviewCount})`
                  : `Guest Experiences · ${ratingValue} ★ (${reviewCount})`}
              </h2>
              <p className="text-sm text-[#14261A]/70 mt-1.5">{t('reviewsSubtitle')}</p>
            </div>

            {reviews.length === 0 ? (
              <div className="rounded-2xl bg-[#F5F8F3] border border-[#143320]/10 p-8 text-center text-sm text-[#14261A]/70">
                {t('noReviewsYet')}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl bg-[#F5F8F3] border border-[#143320]/10 p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#14261A]">{rev.customer_name}</span>
                      <div className="flex items-center gap-0.5 text-[#F4C400]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#14261A]/80 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#143320] text-[#F7FAF6] p-6 sm:p-7 shadow-xl">
            <h3 className="font-display text-xl font-bold mb-4 text-white">{t('leaveReview')}</h3>
            {submitted ? (
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-400/30 text-sm text-emerald-200">
                {t('reviewSuccess')}
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
                    {error}
                  </div>
                )}
                <div>
                  <label className="block text-xs text-white/80 mb-1">{t('customerName')} *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0E2416] border border-white/15 text-sm text-white focus:outline-none focus:border-[#4ADE80]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/80 mb-1">{t('yourRating')}</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating ? 'text-[#F4C400] fill-current' : 'text-white/25'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-white/80 mb-1">{t('yourComment')} *</label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0E2416] border border-white/15 text-sm text-white focus:outline-none focus:border-[#4ADE80]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-2xl bg-[#228B3B] hover:bg-[#1B702F] text-white text-sm font-bold cursor-pointer"
                >
                  {submitting ? '...' : t('submitReview')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contact" className="py-20 bg-[#F5F8F3] text-[#14261A] border-t border-[#143320]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#228B3B]">
                {cafeName} – {tagline}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">{t('locationTitle')}</h2>
            </div>

            <div className="space-y-4 text-sm text-[#14261A]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#228B3B] shrink-0 mt-0.5" />
                <span>
                  {addressLine1}
                  <br />
                  {addressLine2}
                  <br />
                  <span className="text-xs font-semibold text-[#228B3B]">Plus Code: {plusCode}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#228B3B] shrink-0" />
                <a href={`tel:${phoneTel}`} className="hover:text-[#228B3B] font-bold">
                  {phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#228B3B] shrink-0" />
                <span>{openingHours}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${phoneTel}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#143320] hover:bg-[#0E2416] text-white text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F4C400]" />
                <span>{t('callUs')}</span>
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#228B3B] hover:bg-[#1B702F] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t('chatWhatsApp')}</span>
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-[#EAF2E6] border border-[#143320]/15 text-sm font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#228B3B]" />
                <span>{t('getDirections')}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 h-80 sm:h-96 rounded-3xl overflow-hidden border border-[#143320]/15 shadow-xl bg-white">
            <iframe
              title="Clever Cafe Shivamogga Location Map"
              src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
};
