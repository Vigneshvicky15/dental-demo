import { motion, useReducedMotion } from 'framer-motion';
import {
  CalendarCheck2,
  Cpu,
  Heart,
  SlidersHorizontal,
  Sofa,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const FEATURE_ICONS = {
  'patient-focused': Heart,
  'modern-equipment': Cpu,
  'personalized-treatment': SlidersHorizontal,
  'comfortable-environment': Sofa,
  'convenient-scheduling': CalendarCheck2,
};

export default function WhyChooseUs() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="section-padding bg-brand-bg relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-56 rounded-full bg-brand-mint/35 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center rounded-full bg-white border border-brand-mint px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
            {t.about.eyebrow}
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-brand-teal tracking-[-0.02em] leading-tight mt-4">
            {t.about.title}
          </h2>
          <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed mt-3.5">
            {t.about.subtitle}
          </p>
        </motion.div>

        {/* Balanced 6-tile grid (5 features + 1 deep teal booking card) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {t.about.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.id] || Heart;
            return (
              <motion.div
                key={feature.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.06, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-3xl bg-white border border-brand-line p-6 sm:p-7 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-mint-soft border border-brand-mint text-brand-teal flex items-center justify-center group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-brand-teal mt-5 leading-snug">
                  {feature.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed mt-2.5">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}

          {/* 6th Balanced CTA Tile */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-brand-teal text-white p-6 sm:p-7 shadow-elevated flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-brand-mint/15"
            />
            <div className="relative">
              <span className="inline-flex items-center rounded-full bg-white/12 border border-white/15 px-3 py-1 text-[11px] font-semibold text-brand-mint">
                {t.demo.badge}
              </span>
              <h3 className="font-heading font-bold text-xl sm:text-2xl leading-snug mt-4">
                {t.hero.headline}
              </h3>
              <p className="text-sm text-brand-mint/90 leading-relaxed mt-2.5">
                {t.appointment.note}
              </p>
            </div>
            <a
              href="#book"
              className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand-coral hover:bg-brand-coral-hover text-white font-semibold text-sm px-5 py-3.5 shadow-coral transition-all hover:-translate-y-0.5 self-start min-h-[46px]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
