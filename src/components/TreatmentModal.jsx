import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Heart,
  Info,
  X,
} from 'lucide-react';
import TreatmentVisual from './TreatmentVisual';
import { useLanguage } from '../hooks/useLanguage';

export default function TreatmentModal({ treatment, onClose, onBookTreatment }) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!treatment) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [treatment, onClose]);

  const copy = treatment ? t.treatments.items[treatment.id] : null;

  return (
    <AnimatePresence>
      {treatment && copy && (
        <div
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-teal-deep/65 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full sm:max-w-2xl max-h-[92dvh] bg-white rounded-t-3xl sm:rounded-3xl shadow-elevated overflow-hidden flex flex-col"
          >
            {/* Visual Header */}
            <div className="relative h-48 sm:h-60 shrink-0 bg-brand-mint-soft overflow-hidden">
              <TreatmentVisual id={treatment.id} alt={copy.imageAlt} />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-teal-deep/70 via-transparent to-black/15"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.treatments.closeModal}
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-brand-teal shadow-card flex items-center justify-center transition-transform active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="inline-flex items-center rounded-full bg-white/20 backdrop-blur-md border border-white/25 px-3 py-1 text-[11px] font-semibold mb-2">
                  {copy.durationTag}
                </span>
                <h2
                  id="treatment-modal-title"
                  className="font-heading font-bold text-xl sm:text-2xl leading-tight"
                >
                  {copy.title}
                </h2>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-6 flex-1">
              {/* Overview */}
              <div>
                <h3 className="font-heading font-semibold text-xs uppercase tracking-[0.14em] text-brand-muted mb-2">
                  {t.treatments.modalSections.overview}
                </h3>
                <p className="text-sm sm:text-[15px] text-brand-ink leading-relaxed">
                  {copy.overview}
                </p>
              </div>

              {/* Process Steps */}
              <div>
                <h3 className="font-heading font-semibold text-xs uppercase tracking-[0.14em] text-brand-muted mb-3">
                  {t.treatments.modalSections.process}
                </h3>
                <ol className="space-y-2.5">
                  {copy.process.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-2xl bg-brand-bg border border-brand-line/70 px-3.5 py-2.5 text-sm text-brand-ink"
                    >
                      <span className="w-6 h-6 rounded-full bg-brand-teal text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Suitable For */}
              <div>
                <h3 className="font-heading font-semibold text-xs uppercase tracking-[0.14em] text-brand-muted mb-3">
                  {t.treatments.modalSections.suitableFor}
                </h3>
                <ul className="space-y-2">
                  {copy.suitableFor.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-brand-ink"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Comfort Note */}
              <div className="rounded-2xl bg-brand-mint-soft/80 border border-brand-mint p-4 flex items-start gap-3">
                <Heart className="w-5 h-5 text-brand-coral shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading font-semibold text-xs uppercase tracking-wider text-brand-teal">
                    {t.treatments.modalSections.comfortNote}
                  </p>
                  <p className="text-sm text-brand-ink/90 mt-1 leading-relaxed">
                    {copy.comfortNote}
                  </p>
                </div>
              </div>

              {/* Medical Disclaimer */}
              <p className="flex items-start gap-2 text-xs text-brand-muted leading-relaxed">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-brand-muted/80" />
                <span>{t.treatments.modalSections.disclaimer}</span>
              </p>
            </div>

            {/* Sticky Modal Footer */}
            <div className="border-t border-brand-line bg-white px-5 py-4 sm:px-7 safe-bottom flex flex-col sm:flex-row gap-2.5 sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="order-2 sm:order-1 inline-flex items-center justify-center rounded-full border border-brand-line bg-brand-bg hover:bg-brand-mint-soft text-brand-teal font-semibold text-sm px-5 py-3 transition-colors"
              >
                {t.treatments.closeModal}
              </button>
              <button
                type="button"
                onClick={() => onBookTreatment(treatment.id)}
                className="order-1 sm:order-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-coral hover:bg-brand-coral-hover text-white font-semibold text-sm px-6 py-3.5 shadow-coral transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{t.treatments.bookThis}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
