import { motion, useReducedMotion } from 'framer-motion';
import clinicConfig from '../config/clinicConfig';
import { useLanguage } from '../hooks/useLanguage';
import TreatmentCard from './TreatmentCard';

export default function Treatments({ onSelectTreatment, onQuickBook }) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const handleAction = (treatment, directBook = false) => {
    if (directBook) {
      onQuickBook(treatment.id);
    } else {
      onSelectTreatment(treatment);
    }
  };

  return (
    <section id="treatments" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center rounded-full bg-brand-mint-soft border border-brand-mint px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
            {t.treatments.eyebrow}
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-brand-teal tracking-[-0.02em] leading-tight mt-4">
            {t.treatments.title}
          </h2>
          <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed mt-3.5">
            {t.treatments.subtitle}
          </p>
        </motion.div>

        {/* Grid: 1-col mobile, 2-col tablet, 3-col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {clinicConfig.treatments.map((treatment, index) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              index={index}
              onLearnMore={handleAction}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
