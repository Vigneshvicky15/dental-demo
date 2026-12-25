import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { useLanguage } from '../hooks/useLanguage';

export default function Preloader() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const delay = prefersReduced ? 120 : 680;
    const timer = window.setTimeout(() => setVisible(false), delay);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-bg px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <BrandLogo />
            <div className="w-36 h-1 rounded-full bg-brand-mint overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: prefersReduced ? 0.1 : 0.65, ease: 'easeInOut' }}
                className="h-full w-full rounded-full bg-brand-teal"
              />
            </div>
            <p className="text-xs font-medium text-brand-muted text-center">
              {t.preloader.loading}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
