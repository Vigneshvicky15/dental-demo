import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Calendar,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import heroClinicImg from '../assets/hero-clinic.jpg';
import doctorPortraitImg from '../assets/doctor-portrait.jpg';
import clinicConfig from '../config/clinicConfig';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function Hero() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const doctorName =
    lang === 'ta' ? clinicConfig.doctor.nameTa : clinicConfig.doctor.nameEn;
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-brand-bg via-white to-brand-bg pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24"
    >
      {/* Subtle architectural background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-[440px] sm:h-[440px] rounded-full bg-brand-mint/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 w-64 h-64 sm:w-[340px] sm:h-[340px] rounded-full bg-brand-coral/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Copy & CTAs — kept tight so Headline + CTA appear above the fold on 360px+ mobile */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-mint-soft border border-brand-mint px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-brand-teal">
                <Sparkles className="w-3.5 h-3.5 text-brand-coral shrink-0" />
                <span>{t.hero.eyebrow}</span>
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-heading font-bold text-[2.35rem] sm:text-5xl lg:text-[3.75rem] leading-[1.08] tracking-[-0.025em] text-brand-teal"
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              {...fadeUp(0.14)}
              className="text-[15px] sm:text-lg text-brand-muted leading-relaxed max-w-xl"
            >
              {t.hero.subheadline}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.2)}
              className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1"
            >
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-coral hover:bg-brand-coral-hover text-white font-semibold text-[15px] px-7 py-4 shadow-coral transition-all hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto min-h-[52px]"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{t.hero.primaryCta}</span>
              </a>
              <a
                href={`tel:${clinicConfig.contact.phoneHref}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-brand-mint-soft text-brand-teal border border-brand-teal/20 font-semibold text-[15px] px-6 py-4 shadow-soft transition-all hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto min-h-[52px]"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </motion.div>

            {/* Calm supporting trust line & WhatsApp link */}
            <motion.div
              {...fadeUp(0.26)}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1 text-xs sm:text-sm text-brand-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-teal shrink-0" />
                <span>{t.hero.trustNote}</span>
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-brand-teal hover:text-brand-coral transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="underline decoration-brand-mint decoration-2 underline-offset-4">
                  {t.hero.whatsappHint}
                </span>
              </a>
            </motion.div>

            {/* Scroll prompt on desktop */}
            <motion.a
              {...fadeUp(0.32)}
              href="#treatments"
              className="hidden lg:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted hover:text-brand-teal transition-colors pt-4"
            >
              <span>{t.hero.scrollDown}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.a>
          </div>

          {/* Full-width Visual Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Main Studio Photo Frame */}
            <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden shadow-elevated border border-white bg-brand-mint-soft aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4]">
              <img
                src={heroClinicImg}
                alt={t.hero.clinicImageAlt}
                width="1200"
                height="960"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-teal-deep/65 via-brand-teal-deep/10 to-transparent"
              />

              {/* Subtle Demo Visual Tag */}
              <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[10.5px] sm:text-[11px] font-semibold text-brand-teal shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-coral" />
                  {t.demo.clinicVisualLabel}
                </span>
              </div>

              {/* Bottom Overlay Copy inside frame */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-3">
                <div className="text-white max-w-xs sm:max-w-sm">
                  <p className="font-heading font-semibold text-base sm:text-lg leading-snug">
                    {t.hero.clinicCardTitle}
                  </p>
                  <p className="text-xs sm:text-[13px] text-brand-mint/95 mt-0.5">
                    {t.hero.clinicCardSubtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Clinician Portrait Placeholder Floating Card */}
            <a
              href="#doctor"
              className="mt-3 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 lg:-left-10 flex items-center gap-3 rounded-2xl bg-white p-2.5 sm:p-3 pr-4 border border-brand-line shadow-card hover:shadow-elevated transition-all hover:-translate-y-0.5 max-w-full sm:max-w-[290px]"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-brand-mint-soft shrink-0 border border-brand-line">
                <img
                  src={doctorPortraitImg}
                  alt={t.hero.doctorThumbAlt}
                  width="128"
                  height="128"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-brand-coral truncate">
                  {t.hero.doctorCardLabel}
                </p>
                <p className="font-heading font-semibold text-sm text-brand-teal truncate mt-0.5">
                  {doctorName}
                </p>
                <p className="text-[11.5px] text-brand-muted truncate">
                  {lang === 'ta'
                    ? clinicConfig.brand.locationTa
                    : clinicConfig.brand.locationEn}
                </p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
