import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Smile,
  Sparkles,
  Sun,
} from 'lucide-react';
import TreatmentVisual from './TreatmentVisual';
import { useLanguage } from '../hooks/useLanguage';

const ICONS = {
  Sparkles,
  ShieldCheck,
  Smile,
  Layers,
  Sun,
  HeartHandshake,
};

export default function TreatmentCard({ treatment, index, onLearnMore }) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const Icon = ICONS[treatment.icon] || Sparkles;
  const copy = t.treatments.items[treatment.id];

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col h-full rounded-3xl bg-white border border-brand-line overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
    >
      {/* Visual Header */}
      <button
        type="button"
        onClick={() => onLearnMore(treatment)}
        aria-label={`${t.treatments.learnMore}: ${copy.title}`}
        className="relative w-full aspect-[4/3] overflow-hidden bg-brand-mint-soft text-left focus:outline-none"
      >
        <TreatmentVisual
          id={treatment.id}
          alt={copy.imageAlt}
          className="transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3.5 left-3.5 inline-flex items-center rounded-full bg-white/92 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-brand-teal shadow-sm">
          {copy.durationTag}
        </span>
      </button>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded-2xl bg-brand-mint-soft border border-brand-mint flex items-center justify-center text-brand-teal shrink-0 group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold text-brand-muted/70 tabular-nums mt-1">
            0{index + 1}
          </span>
        </div>

        <h3 className="font-heading font-semibold text-lg sm:text-[1.2rem] text-brand-teal mt-4 leading-snug">
          {copy.title}
        </h3>

        <p className="text-sm text-brand-muted leading-relaxed mt-2 flex-1">
          {copy.shortDesc}
        </p>

        <div className="pt-5 mt-4 border-t border-brand-line/70 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onLearnMore(treatment)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal hover:text-brand-coral transition-colors min-h-[40px]"
          >
            <span>{t.treatments.learnMore}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              onLearnMore(treatment, true);
            }}
            className="inline-flex items-center justify-center rounded-full bg-brand-mint-soft hover:bg-brand-coral text-brand-teal hover:text-white text-xs font-semibold px-3.5 py-2 transition-colors min-h-[36px] whitespace-nowrap"
          >
            {t.mobileBar.book === 'BOOK' ? 'Book' : t.mobileBar.book}
          </a>
        </div>
      </div>
    </motion.article>
  );
}
