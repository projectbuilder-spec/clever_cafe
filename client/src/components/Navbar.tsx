import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { totalCount, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/#home', label: t('navHome') },
    { href: '/#menu', label: t('navMenu') },
    { href: '/#reserve', label: t('navReserve') },
    { href: '/#gallery', label: t('navGallery') },
    { href: '/#events', label: t('navEvents') },
    { href: '/#contact', label: t('navContact') },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') return;
    const id = href.split('#')[1];
    if (id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isAdmin) {
    return (
      <header className="fixed top-0 inset-x-0 z-50 bg-[#0F1612]/95 backdrop-blur-xl border-b border-[#F7FAF6]/10 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/images/clever-cafe-logo.png"
              alt="Clever Cafe Logo"
              className="w-10 h-10 rounded-xl object-cover border border-[#228B3B]/40 shadow-lg"
            />
            <div>
              <div className="font-display text-lg font-bold text-[#F7FAF6] leading-none">{t('brandName')}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#F4C400] mt-1 font-medium">Admin Portal</div>
            </div>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#F7FAF6] bg-[#228B3B] hover:bg-[#1B702F] px-4 py-2 rounded-full transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t('backToSite')}</span>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 transition-all duration-300 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[70px] rounded-2xl flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border border-[#143320]/12 shadow-lg shadow-[#143320]/10'
            : 'bg-white/85 backdrop-blur-md border border-[#143320]/10 shadow-sm'
        }`}
      >
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/images/clever-cafe-logo.png"
            alt="Clever Cafe Logo"
            className="w-11 h-11 rounded-xl object-cover border border-[#143320]/15 shadow-md group-hover:scale-105 transition-transform bg-[#1F2421]"
          />
          <div>
            <div className="font-display text-lg font-bold tracking-tight text-[#14261A] leading-none">
              {t('brandName')}
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-[#228B3B] mt-1 font-bold">
              {t('tagline')}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F5F8F3] px-2 py-1.5 rounded-full border border-[#143320]/10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                  handleNavClick(link.href);
                }
              }}
              className="text-xs font-semibold text-[#14261A]/80 hover:text-[#14261A] hover:bg-white px-3.5 py-1.5 rounded-full transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language Switcher"
            className="flex items-center bg-[#F5F8F3] border border-[#143320]/12 rounded-full p-1 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('kn')}
              className={`px-2.5 py-1 rounded-full transition-all font-kannada cursor-pointer ${
                lang === 'kn' ? 'bg-[#143320] text-white shadow-sm' : 'text-[#14261A]/70 hover:text-[#14261A]'
              }`}
            >
              ಕನ್ನಡ
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                lang === 'en' ? 'bg-[#143320] text-white shadow-sm' : 'text-[#14261A]/70 hover:text-[#14261A]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={t('cartTitle')}
            className="relative flex items-center gap-2 bg-[#228B3B] hover:bg-[#1B702F] text-white px-3.5 py-2 rounded-full shadow-md shadow-[#228B3B]/20 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-bold">{t('cartTitle')}</span>
            {totalCount > 0 && (
              <motion.span
                key={totalCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="bg-[#F4C400] text-[#14261A] text-xs font-extrabold min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center"
              >
                {totalCount}
              </motion.span>
            )}
          </button>

          <Link
            to="/admin"
            title={t('navAdmin')}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[#143320] hover:bg-[#EAF2E6] border border-[#143320]/15 px-3 py-2 rounded-full transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#228B3B]" />
            <span>{t('navAdmin')}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-full bg-[#F5F8F3] text-[#14261A] border border-[#143320]/12 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="pointer-events-auto lg:hidden mt-2 max-w-7xl mx-auto rounded-2xl bg-white/95 backdrop-blur-xl border border-[#143320]/12 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (location.pathname === '/') {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }
                  }}
                  className="px-3 py-2.5 rounded-xl text-sm font-semibold text-[#14261A] hover:bg-[#F5F8F3]"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-semibold text-[#228B3B] hover:bg-[#F5F8F3] flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                {t('navAdmin')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
