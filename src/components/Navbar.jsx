import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Globe, Menu, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import clinicConfig from '../config/clinicConfig';
import { useLanguage } from '../hooks/useLanguage';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#treatments', label: t.nav.treatments },
    { href: '#doctor', label: t.nav.doctor },
    { href: '#contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Subtle Demo Identification Bar */}
      {clinicConfig.isDemo && (
        <div className="bg-brand-teal text-white/95 text-[11px] sm:text-xs py-1.5 px-3 text-center">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-coral px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shrink-0">
              {t.demo.badge}
            </span>
            <span className="truncate sm:whitespace-normal">{t.demo.banner}</span>
          </div>
        </div>
      )}

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? 'glass-surface border-b border-brand-line/90 shadow-soft'
            : 'bg-brand-bg/92 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-2">
          {/* Logo */}
          <a
            href="#home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal rounded-xl"
            aria-label={clinicConfig.brand.name}
          >
            <span className="sm:hidden">
              <BrandLogo compact />
            </span>
            <span className="hidden sm:inline-flex">
              <BrandLogo />
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-brand-ink/80 hover:text-brand-teal transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-brand-coral after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Bilingual Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full bg-white border border-brand-line p-0.5 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                aria-label={t.nav.switchToEnglish}
                className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all min-w-[34px] ${
                  lang === 'en'
                    ? 'bg-brand-teal text-white shadow-sm'
                    : 'text-brand-muted hover:text-brand-teal'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ta')}
                aria-pressed={lang === 'ta'}
                aria-label={t.nav.switchToTamil}
                className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all min-w-[44px] ${
                  lang === 'ta'
                    ? 'bg-brand-teal text-white shadow-sm'
                    : 'text-brand-muted hover:text-brand-teal'
                }`}
              >
                தமிழ்
              </button>
            </div>

            {/* Desktop Book CTA */}
            <a
              href="#book"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-brand-coral hover:bg-brand-coral-hover text-white text-sm font-semibold px-5 py-2.5 shadow-coral transition-all hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.nav.bookAppointment}</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-brand-line text-brand-teal hover:bg-brand-mint-soft transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-white border-t border-brand-line shadow-elevated"
            >
              <div className="px-4 py-5 space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className="flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] font-medium text-brand-ink hover:bg-brand-mint-soft hover:text-brand-teal transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-mint" />
                  </a>
                ))}

                <div className="pt-3 mt-2 border-t border-brand-line grid grid-cols-1 gap-2.5">
                  <a
                    href="#book"
                    onClick={handleNavClick}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-coral hover:bg-brand-coral-hover text-white font-semibold py-3.5 px-5 shadow-coral transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.nav.bookAppointment}</span>
                  </a>
                  <a
                    href={`tel:${clinicConfig.contact.phoneHref}`}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-mint-soft text-brand-teal font-semibold py-3 px-5 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{clinicConfig.contact.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-2 flex items-center justify-center gap-2 text-xs text-brand-muted">
                  <Globe className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'en' ? 'English · தமிழ் available above' : 'தமிழ் · ஆங்கிலத்திற்கு மேலே மாற்றவும்'}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
