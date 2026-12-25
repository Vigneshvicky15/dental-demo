import { motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import clinicConfig from '../config/clinicConfig';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function Contact() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const addressText =
    lang === 'ta' ? clinicConfig.address.ta : clinicConfig.address.en;
  const landmarkText =
    lang === 'ta'
      ? clinicConfig.address.landmarkTa
      : clinicConfig.address.landmarkEn;
  const timingsText =
    lang === 'ta' ? clinicConfig.timings.ta : clinicConfig.timings.en;
  const weekdaysText =
    lang === 'ta'
      ? clinicConfig.timings.weekdaysPlaceholderTa
      : clinicConfig.timings.weekdaysPlaceholderEn;
  const sundayText =
    lang === 'ta'
      ? clinicConfig.timings.sundayPlaceholderTa
      : clinicConfig.timings.sundayPlaceholderEn;

  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  return (
    <section id="contact" className="section-padding bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center rounded-full bg-white border border-brand-mint px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
            {t.contact.eyebrow}
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-brand-teal tracking-[-0.02em] leading-tight mt-4">
            {t.contact.title}
          </h2>
          <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed mt-3">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <a
              href={`tel:${clinicConfig.contact.phoneHref}`}
              className="group rounded-3xl bg-white border border-brand-line p-5 shadow-soft hover:shadow-card transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-mint-soft text-brand-teal flex items-center justify-center shrink-0 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  {t.contact.phoneLabel}
                </p>
                <p className="font-heading font-semibold text-base text-brand-teal mt-0.5">
                  {clinicConfig.contact.phoneDisplay}
                </p>
                <p className="text-xs text-brand-coral font-medium mt-1">
                  {t.contact.callAction}
                </p>
              </div>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl bg-white border border-brand-line p-5 shadow-soft hover:shadow-card transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-mint-soft text-brand-teal flex items-center justify-center shrink-0 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  {t.contact.whatsappLabel}
                </p>
                <p className="font-heading font-semibold text-base text-brand-teal mt-0.5">
                  {clinicConfig.contact.whatsappDisplay}
                </p>
                <p className="text-xs text-brand-teal font-medium mt-1 inline-flex items-center gap-1">
                  <span>{t.contact.whatsappAction}</span>
                  <ExternalLink className="w-3 h-3" />
                </p>
              </div>
            </a>

            <div className="rounded-3xl bg-white border border-brand-line p-5 shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-mint-soft text-brand-teal flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  {t.contact.addressLabel}
                </p>
                <p className="font-heading font-semibold text-sm sm:text-[15px] text-brand-ink mt-1 leading-snug">
                  {addressText}
                </p>
                <p className="text-xs text-brand-muted mt-1">{landmarkText}</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-brand-line p-5 shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-mint-soft text-brand-teal flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  {t.contact.hoursLabel}
                </p>
                <p className="font-heading font-semibold text-sm text-brand-ink mt-1">
                  {timingsText}
                </p>
                <p className="text-xs text-brand-muted mt-1">{weekdaysText}</p>
                <p className="text-xs text-brand-muted">{sundayText}</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder / Live Embed Container */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[390px] rounded-3xl sm:rounded-4xl overflow-hidden border border-brand-line bg-white shadow-card">
              {clinicConfig.address.embedUrl ? (
                <iframe
                  title={clinicConfig.brand.name}
                  src={clinicConfig.address.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 min-h-[320px]"
                />
              ) : (
                /* Stylized Clean Architectural Map Placeholder */
                <div className="relative w-full h-full min-h-[320px] sm:min-h-[390px] flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-gradient-to-br from-[#EBF7F3] via-[#F7FAF9] to-[#DCEFE8]">
                  {/* Subtle geometric street grid decoration */}
                  <svg
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern
                        id="map-grid"
                        width="64"
                        height="64"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 64 0 L 0 0 0 64"
                          fill="none"
                          stroke="#B7D7CE"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#map-grid)" />
                    <path
                      d="M -20 260 Q 180 180 340 240 T 760 150"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 180 -20 L 240 460"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="10"
                    />
                    <path
                      d="M 460 -20 L 420 460"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="8"
                    />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center max-w-md">
                    <div className="w-16 h-16 rounded-full bg-brand-teal text-white shadow-elevated flex items-center justify-center border-4 border-white mb-4">
                      <MapPin className="w-7 h-7 text-brand-coral" />
                    </div>
                    <span className="inline-flex items-center rounded-full bg-white/95 border border-brand-mint px-3 py-1 text-[11px] font-semibold text-brand-teal shadow-sm mb-3">
                      {t.contact.demoLocationBadge}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-brand-teal">
                      {t.contact.mapTitle}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed mt-2">
                      {t.contact.mapSubtitle}
                    </p>
                    <a
                      href={clinicConfig.address.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand-teal hover:bg-brand-teal-deep text-white font-semibold text-sm px-6 py-3.5 shadow-card transition-all hover:-translate-y-0.5 min-h-[48px]"
                    >
                      <Navigation className="w-4 h-4 text-brand-mint" />
                      <span>{t.contact.getDirections}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
