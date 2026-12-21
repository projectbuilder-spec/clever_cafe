import React from 'react';
import { Instagram, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  settings?: Record<string, string>;
}

export const Footer: React.FC<FooterProps> = ({ settings = {} }) => {
  const { lang, t } = useLanguage();
  const cafeName = (lang === 'kn' ? settings.cafe_name_kn : settings.cafe_name_en) || t('brandName');
  const tagline = (lang === 'kn' ? settings.tagline_kn : settings.tagline_en) || t('tagline');
  const phoneDisplay = settings.phone_display || '+91 63609 38367';
  const phoneTel = settings.phone_tel || '+916360938367';
  const whatsappNumber = settings.whatsapp_number || '916360938367';
  const instagramHandle = settings.instagram_handle || '@clevercafe.shivamogga';
  const addressLine1 =
    settings.address_line1 || 'Hudco Circle, 100 Feet Rd, near Kariyappa Building, Adarsh Layout,';
  const addressLine2 = settings.address_line2 || 'Vinoba Nagara, Shivamogga, Karnataka – 577204';

  const mapsQuery = encodeURIComponent(`${cafeName}, ${addressLine1} ${addressLine2}`);

  return (
    <footer className="bg-[#0E2416] text-[#F7FAF6]/85 border-t border-[#143320] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F7FAF6]/10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/clever-cafe-logo.png"
              alt="Clever Cafe Logo"
              className="w-11 h-11 rounded-xl object-cover border border-[#228B3B]/40 shadow-md bg-[#1F2421]"
            />
            <div>
              <div className="font-display text-lg font-bold text-[#F7FAF6]">{cafeName}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#F4C400]">{tagline}</div>
            </div>
          </div>
          <p className="text-xs text-[#F7FAF6]/60 leading-relaxed">{t('aboutText')}</p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#F4C400] mb-4">
            {t('footerExplore')}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-[#2E9E4B] transition-colors">{t('navHome')}</a></li>
            <li><a href="#menu" className="hover:text-[#2E9E4B] transition-colors">{t('navMenu')}</a></li>
            <li><a href="#gallery" className="hover:text-[#2E9E4B] transition-colors">{t('navGallery')}</a></li>
            <li><a href="#reserve" className="hover:text-[#2E9E4B] transition-colors">{t('navReserve')}</a></li>
            <li><a href="#contact" className="hover:text-[#2E9E4B] transition-colors">{t('navContact')}</a></li>
            <li>
              <Link to="/admin" className="inline-flex items-center gap-1.5 text-[#F4C400]/80 hover:text-[#F4C400] transition-colors">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t('navAdmin')}</span>
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#F4C400] mb-4">
            {t('footerContact')}
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#2E9E4B]" />
              <a href={`tel:${phoneTel}`} className="hover:text-white">{phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {t('chatWhatsApp')}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="w-4 h-4 text-[#2E9E4B]" />
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#F4C400] mb-4">
            {t('footerAddressTitle')}
          </h4>
          <p className="text-xs text-[#F7FAF6]/70 leading-relaxed mb-3">
            {addressLine1} {addressLine2}.
          </p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4C400] hover:text-[#2E9E4B]"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{t('getDirections')}</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-center text-xs text-[#F7FAF6]/45">
        {t('footerCopyright')}
      </div>
    </footer>
  );
};
