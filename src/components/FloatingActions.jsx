import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingActions() {
  const { lang, t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t.footer.backToTop}
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ duration: 0.2 }}
            className="w-11 h-11 rounded-full bg-white hover:bg-brand-mint-soft text-brand-teal border border-brand-line shadow-card flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatingWhatsapp.aria}
        className="group inline-flex items-center gap-2.5 rounded-full bg-brand-teal hover:bg-brand-teal-deep text-white pl-4 pr-5 py-3.5 shadow-elevated transition-all hover:-translate-y-0.5 border border-white/15"
      >
        <span className="relative flex h-3 w-3 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-mint opacity-65" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-mint" />
        </span>
        <MessageCircle className="w-5 h-5 text-brand-mint shrink-0" />
        <span className="text-sm font-semibold whitespace-nowrap">
          {t.floatingWhatsapp.tooltip}
        </span>
      </a>
    </div>
  );
}
