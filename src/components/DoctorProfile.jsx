import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Calendar,
  FileText,
  GraduationCap,
  Phone,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import doctorPortraitImg from '../assets/doctor-portrait.jpg';
import clinicConfig from '../config/clinicConfig';
import { useLanguage } from '../hooks/useLanguage';

export default function DoctorProfile() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const doctorName =
    lang === 'ta' ? clinicConfig.doctor.nameTa : clinicConfig.doctor.nameEn;

  const details = [
    {
      icon: GraduationCap,
      label: t.doctor.qualificationLabel,
      value:
        lang === 'ta'
          ? clinicConfig.doctor.qualificationTa
          : clinicConfig.doctor.qualificationEn,
    },
    {
      icon: Stethoscope,
      label: t.doctor.specializationLabel,
      value:
        lang === 'ta'
          ? clinicConfig.doctor.specializationTa
          : clinicConfig.doctor.specializationEn,
    },
    {
      icon: Award,
      label: t.doctor.experienceLabel,
      value:
        lang === 'ta'
          ? clinicConfig.doctor.experienceTa
          : clinicConfig.doctor.experienceEn,
    },
    {
      icon: FileText,
      label: t.doctor.registrationLabel,
      value:
        lang === 'ta'
          ? clinicConfig.doctor.registrationNoteTa
          : clinicConfig.doctor.registrationNoteEn,
    },
  ];

  return (
    <section id="doctor" className="section-padding bg-brand-bg relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-brand-mint/40 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Doctor Portrait Frame */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto">
              {/* Decorative offset backing */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-4 -right-4 inset-x-4 top-6 rounded-4xl bg-brand-mint/70 border border-brand-mint"
              />
              <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden bg-white border border-brand-line shadow-elevated aspect-[3/4]">
                <img
                  src={doctorPortraitImg}
                  alt={t.hero.doctorThumbAlt}
                  loading="lazy"
                  width="750"
                  height="1000"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-teal-deep/75 to-transparent"
                />
                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-brand-teal shadow-sm">
                    <UserCheck className="w-3.5 h-3.5 text-brand-coral" />
                    {t.demo.doctorPhotoLabel}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-heading font-bold text-xl leading-snug">
                    {doctorName}
                  </p>
                  <p className="text-xs text-brand-mint/95 mt-0.5">
                    {lang === 'ta'
                      ? clinicConfig.doctor.qualificationTa
                      : clinicConfig.doctor.qualificationEn}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Doctor Info */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="inline-flex items-center rounded-full bg-white border border-brand-mint px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
                {t.doctor.eyebrow}
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-brand-teal tracking-[-0.02em] leading-tight mt-4">
                {t.doctor.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-brand-muted leading-relaxed mt-3 max-w-xl">
                {t.doctor.subtitle}
              </p>
            </div>

            {/* Editable Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white border border-brand-line p-4 shadow-soft flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-mint-soft text-brand-teal flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                        {item.label}
                      </p>
                      <p className="font-heading font-semibold text-sm text-brand-ink mt-1 break-words">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Introduction Placeholder */}
            <div className="rounded-3xl bg-white border border-brand-line p-5 sm:p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-coral mb-2">
                {t.doctor.bioHeading}
              </p>
              <p className="text-sm sm:text-[15px] text-brand-ink/90 leading-relaxed">
                {t.doctor.bio}
              </p>
              <p className="text-xs text-brand-muted mt-3 pt-3 border-t border-brand-line/70">
                {t.doctor.editHint}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-coral hover:bg-brand-coral-hover text-white font-semibold text-sm px-6 py-3.5 shadow-coral transition-all hover:-translate-y-0.5 active:translate-y-0 min-h-[48px]"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.doctor.ctaBook}</span>
              </a>
              <a
                href={`tel:${clinicConfig.contact.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-brand-mint-soft text-brand-teal border border-brand-teal/20 font-semibold text-sm px-6 py-3.5 shadow-soft transition-colors min-h-[48px]"
              >
                <Phone className="w-4 h-4" />
                <span>{t.doctor.ctaCall}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
