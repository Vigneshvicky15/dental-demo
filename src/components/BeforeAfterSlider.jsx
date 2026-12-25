import { useCallback, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, MoveHorizontal } from 'lucide-react';
import smileAfterImg from '../assets/smile-after.jpg';
import { useLanguage } from '../hooks/useLanguage';

export default function BeforeAfterSlider() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center mb-8 sm:mb-12"
        >
          <span className="inline-flex items-center rounded-full bg-brand-mint-soft border border-brand-mint px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
            {t.beforeAfter.eyebrow}
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-brand-teal tracking-[-0.02em] leading-tight mt-4">
            {t.beforeAfter.title}
          </h2>
          <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed mt-3">
            {t.beforeAfter.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl sm:rounded-4xl bg-brand-bg border border-brand-line p-3 sm:p-5 shadow-card"
        >
          {/* Comparison Canvas */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden select-none touch-none cursor-ew-resize bg-brand-mint-soft"
          >
            {/* Base AFTER layer (full brightness natural enamel) */}
            <img
              src={smileAfterImg}
              alt={t.beforeAfter.imageAfterAlt}
              draggable={false}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />

            {/* Clipped BEFORE layer (exact same alignment with realistic subtly warmer, slightly duller enamel tone for clear demo comparison) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                clipPath: `inset(0 ${100 - position}% 0 0)`,
              }}
            >
              <img
                src={smileAfterImg}
                alt={t.beforeAfter.imageBeforeAlt}
                draggable={false}
                loading="lazy"
                style={{
                  filter: 'sepia(0.32) brightness(0.9) saturate(1.18) contrast(0.96)',
                }}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute top-3.5 left-3.5 sm:top-5 sm:left-5 inline-flex items-center rounded-full bg-brand-teal-deep/85 backdrop-blur-md text-white px-3 py-1.5 text-[11px] sm:text-xs font-semibold shadow-sm">
              {t.beforeAfter.beforeLabel}
            </span>
            <span className="pointer-events-none absolute top-3.5 right-3.5 sm:top-5 sm:right-5 inline-flex items-center rounded-full bg-white/95 backdrop-blur-md text-brand-teal px-3 py-1.5 text-[11px] sm:text-xs font-semibold shadow-sm">
              {t.beforeAfter.afterLabel}
            </span>

            {/* Vertical Divider & Accessible Drag Handle */}
            <div
              style={{ left: `${position}%` }}
              className="absolute top-0 bottom-0 -translate-x-1/2 w-[3px] bg-white shadow-[0_0_16px_rgba(7,56,52,0.45)] pointer-events-none"
            >
              <div
                role="slider"
                tabIndex={0}
                aria-label={t.beforeAfter.sliderAriaLabel}
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(position)}
                onKeyDown={handleKeyDown}
                className={`pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brand-teal text-white border-[3px] border-white shadow-elevated flex items-center justify-center transition-transform cursor-ew-resize ${
                  dragging ? 'scale-110 bg-brand-coral' : 'hover:scale-105'
                }`}
              >
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Caption & Honest Demo Notice */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal">
              <MoveHorizontal className="w-4 h-4 text-brand-coral shrink-0" />
              {t.beforeAfter.hint}
            </span>
            <span className="text-[11px] font-medium text-brand-muted">
              {t.demo.notRealPatient}
            </span>
          </div>

          <div className="mt-3 rounded-2xl bg-white border border-brand-line px-4 py-3 flex items-start gap-2.5 text-xs text-brand-muted leading-relaxed">
            <AlertCircle className="w-4 h-4 text-brand-coral shrink-0 mt-0.5" />
            <span>{t.beforeAfter.disclaimer}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
