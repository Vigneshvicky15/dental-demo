import {
  ArrowUp,
  Instagram,
  Facebook,
  Youtube,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import clinicConfig from '../config/clinicConfig';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer({ onOpenTreatmentById }) {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#treatments', label: t.nav.treatments },
    { href: '#doctor', label: t.nav.doctor },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: t.nav.contact },
  ];

  const socials = [
    { icon: Instagram, label: 'Instagram', href: clinicConfig.social.instagram },
    { icon: Facebook, label: 'Facebook', href: clinicConfig.social.facebook },
    { icon: Youtube, label: 'YouTube', href: clinicConfig.social.youtube },
  ];

  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-teal text-white mobile-bar-spacer md:pb-0 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-mint/10 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" aria-label={clinicConfig.brand.name}>
              <BrandLogo inverted />
            </a>
            <p className="text-sm text-brand-mint/85 leading-relaxed max-w-sm">
              {t.footer.intro}
            </p>
            <div className="pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-mint/70 mb-2.5">
                {t.footer.followTitle}
              </p>
              <div className="flex items-center gap-2.5">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      onClick={(e) => {
                        if (s.href.startsWith('#')) e.preventDefault();
                      }}
                      title={`${s.label} — ${t.footer.socialNote}`}
                      aria-label={s.label}
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-coral text-brand-mint hover:text-white flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
              <p className="text-[11px] text-brand-mint/60 mt-2">
                {t.footer.socialNote}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-semibold text-sm text-white mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-mint/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="font-heading font-semibold text-sm text-white mb-4">
              {t.footer.treatmentsTitle}
            </h3>
            <ul className="space-y-2.5">
              {clinicConfig.treatments.map((tr) => (
                <li key={tr.id}>
                  <button
                    type="button"
                    onClick={() => onOpenTreatmentById(tr.id)}
                    className="text-sm text-brand-mint/80 hover:text-white transition-colors text-left"
                  >
                    {t.treatments.items[tr.id].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-heading font-semibold text-sm text-white mb-4">
              {t.footer.contactTitle}
            </h3>
            <a
              href={`tel:${clinicConfig.contact.phoneHref}`}
              className="flex items-start gap-2.5 text-sm text-brand-mint/85 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-coral shrink-0 mt-0.5" />
              <span>{clinicConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-sm text-brand-mint/85 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-brand-coral shrink-0 mt-0.5" />
              <span>{clinicConfig.contact.whatsappDisplay}</span>
            </a>
            <div className="flex items-start gap-2.5 text-sm text-brand-mint/85">
              <MapPin className="w-4 h-4 text-brand-coral shrink-0 mt-0.5" />
              <span>
                {lang === 'ta' ? clinicConfig.address.ta : clinicConfig.address.en}
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-brand-mint/85">
              <Clock className="w-4 h-4 text-brand-coral shrink-0 mt-0.5" />
              <span>
                {lang === 'ta' ? clinicConfig.timings.ta : clinicConfig.timings.en}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs sm:text-sm text-white/90">
              © {year} {t.footer.copyright}
            </p>
            <p className="text-[11px] text-brand-mint/65 max-w-2xl leading-relaxed">
              {t.footer.demoDisclaimer}
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start sm:self-center rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 transition-colors shrink-0"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
