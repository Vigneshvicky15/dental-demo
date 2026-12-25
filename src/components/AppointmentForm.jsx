import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import clinicConfig from '../config/clinicConfig';
import { useLanguage } from '../hooks/useLanguage';
import {
  buildAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function AppointmentForm({ preselectedTreatment }) {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const treatmentOptions = useMemo(
    () => [
      { id: 'general', label: t.appointment.fields.generalOption },
      ...clinicConfig.treatments.map((tr) => ({
        id: tr.id,
        label: t.treatments.items[tr.id].title,
      })),
    ],
    [t]
  );

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    date: '',
    treatment: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submission, setSubmission] = useState(null);

  useEffect(() => {
    if (preselectedTreatment) {
      setForm((prev) => ({ ...prev, treatment: preselectedTreatment }));
      setErrors((prev) => ({ ...prev, treatment: undefined }));
      setSubmission(null);
    }
  }, [preselectedTreatment]);

  const minDate = getTodayIso();

  const validate = () => {
    const next = {};
    const trimmedName = form.fullName.trim();
    if (trimmedName.length < 2) {
      next.fullName = t.appointment.validation.nameRequired;
    }

    const rawDigits = form.phone.replace(/[^\d]/g, '');
    const indianDigits =
      rawDigits.length === 12 && rawDigits.startsWith('91')
        ? rawDigits.slice(2)
        : rawDigits.length === 11 && rawDigits.startsWith('0')
        ? rawDigits.slice(1)
        : rawDigits;

    if (!rawDigits) {
      next.phone = t.appointment.validation.phoneRequired;
    } else if (!/^[6-9]\d{9}$/.test(indianDigits)) {
      next.phone = t.appointment.validation.phoneInvalid;
    }

    if (!form.date) {
      next.date = t.appointment.validation.dateRequired;
    } else if (form.date < minDate) {
      next.date = t.appointment.validation.datePast;
    }

    if (!form.treatment) {
      next.treatment = t.appointment.validation.treatmentRequired;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedObj = treatmentOptions.find((o) => o.id === form.treatment);
    const treatmentLabel = selectedObj
      ? selectedObj.label
      : t.appointment.fields.generalOption;

    const msgText = buildAppointmentWhatsAppMessage({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      date: form.date,
      treatment: treatmentLabel,
      message: form.message,
      lang,
    });

    const url = buildWhatsAppUrl(msgText);
    setSubmission({ url, msgText });

    // Open WhatsApp in a new tab for the user to review & send manually
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmission(null);
  };

  const inputBase =
    'w-full rounded-2xl border bg-brand-bg/60 px-4 py-3.5 text-[15px] text-brand-ink placeholder:text-brand-muted/70 transition-all focus:bg-white focus:outline-none focus:ring-2 min-h-[50px]';

  return (
    <section
      id="book"
      className="section-padding bg-gradient-to-b from-brand-bg to-brand-mint-soft/55 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-brand-mint/50 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Guide Panel */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="inline-flex items-center rounded-full bg-white border border-brand-mint px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
                {t.appointment.eyebrow}
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-brand-teal tracking-[-0.02em] leading-tight mt-4">
                {t.appointment.title}
              </h2>
              <p className="text-[15px] text-brand-muted leading-relaxed mt-3">
                {t.appointment.subtitle}
              </p>
            </div>

            <div className="rounded-3xl bg-white border border-brand-line p-5 sm:p-6 shadow-soft space-y-4">
              <p className="font-heading font-semibold text-sm text-brand-teal flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-brand-coral" />
                {t.appointment.howItWorksTitle}
              </p>
              <ol className="space-y-3">
                {t.appointment.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-brand-ink/90">
                    <span className="w-6 h-6 rounded-full bg-brand-mint text-brand-teal font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <a
              href={`tel:${clinicConfig.contact.phoneHref}`}
              className="flex items-center justify-between gap-4 rounded-2xl bg-brand-teal text-white p-4 sm:p-5 shadow-card hover:bg-brand-teal-deep transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-brand-mint" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-brand-mint/90 font-semibold">
                    {t.contact.callAction}
                  </p>
                  <p className="font-heading font-bold text-base sm:text-lg truncate">
                    {clinicConfig.contact.phoneDisplay}
                  </p>
                </div>
              </div>
              <Calendar className="w-5 h-5 text-brand-mint shrink-0" />
            </a>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl sm:rounded-4xl bg-white border border-brand-line p-5 sm:p-8 lg:p-9 shadow-elevated">
              {submission ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-mint text-brand-teal flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl sm:text-2xl text-brand-teal">
                        {t.appointment.success.title}
                      </h3>
                      <p className="text-sm text-brand-muted leading-relaxed mt-1.5">
                        {t.appointment.success.description}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-brand-bg border border-brand-line p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted mb-2">
                      {t.appointment.success.previewLabel}
                    </p>
                    <pre className="whitespace-pre-wrap font-body text-sm text-brand-ink leading-relaxed">
                      {submission.msgText}
                    </pre>
                  </div>

                  <div className="rounded-2xl bg-[#FFF6F4] border border-brand-coral/30 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-brand-ink/90">
                    <AlertCircle className="w-4 h-4 text-brand-coral shrink-0 mt-0.5" />
                    <span>{t.appointment.success.important}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                      href={submission.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-teal hover:bg-brand-teal-deep text-white font-semibold text-sm px-6 py-3.5 shadow-card transition-all min-h-[50px] flex-1"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.appointment.success.openAgain}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-bg hover:bg-brand-mint-soft text-brand-teal border border-brand-line font-semibold text-sm px-6 py-3.5 transition-colors min-h-[50px]"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{t.appointment.success.reset}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                  {/* Single-column on mobile, balanced 2-col only on sm+ for compact fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="appt-name"
                        className="block text-sm font-semibold text-brand-teal mb-1.5"
                      >
                        {t.appointment.fields.fullName} <span className="text-brand-coral">*</span>
                      </label>
                      <input
                        id="appt-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        placeholder={t.appointment.fields.fullNamePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-name' : undefined}
                        className={`${inputBase} ${
                          errors.fullName
                            ? 'border-brand-coral focus:ring-brand-coral/30'
                            : 'border-brand-line focus:border-brand-teal focus:ring-brand-teal/20'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="err-name" className="mt-1.5 text-xs font-medium text-brand-coral flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="appt-phone"
                        className="block text-sm font-semibold text-brand-teal mb-1.5"
                      >
                        {t.appointment.fields.phone} <span className="text-brand-coral">*</span>
                      </label>
                      <input
                        id="appt-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder={t.appointment.fields.phonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        className={`${inputBase} ${
                          errors.phone
                            ? 'border-brand-coral focus:ring-brand-coral/30'
                            : 'border-brand-line focus:border-brand-teal focus:ring-brand-teal/20'
                        }`}
                      />
                      {errors.phone && (
                        <p id="err-phone" className="mt-1.5 text-xs font-medium text-brand-coral flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="appt-date"
                        className="block text-sm font-semibold text-brand-teal mb-1.5"
                      >
                        {t.appointment.fields.date} <span className="text-brand-coral">*</span>
                      </label>
                      <input
                        id="appt-date"
                        name="date"
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={handleChange('date')}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'err-date' : undefined}
                        className={`${inputBase} ${
                          errors.date
                            ? 'border-brand-coral focus:ring-brand-coral/30'
                            : 'border-brand-line focus:border-brand-teal focus:ring-brand-teal/20'
                        }`}
                      />
                      {errors.date && (
                        <p id="err-date" className="mt-1.5 text-xs font-medium text-brand-coral flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="appt-treatment"
                        className="block text-sm font-semibold text-brand-teal mb-1.5"
                      >
                        {t.appointment.fields.treatment} <span className="text-brand-coral">*</span>
                      </label>
                      <select
                        id="appt-treatment"
                        name="treatment"
                        value={form.treatment}
                        onChange={handleChange('treatment')}
                        aria-invalid={Boolean(errors.treatment)}
                        aria-describedby={errors.treatment ? 'err-treatment' : undefined}
                        className={`${inputBase} ${
                          errors.treatment
                            ? 'border-brand-coral focus:ring-brand-coral/30'
                            : 'border-brand-line focus:border-brand-teal focus:ring-brand-teal/20'
                        }`}
                      >
                        <option value="">{t.appointment.fields.treatmentPlaceholder}</option>
                        {treatmentOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.treatment && (
                        <p id="err-treatment" className="mt-1.5 text-xs font-medium text-brand-coral flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.treatment}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="appt-message"
                      className="block text-sm font-semibold text-brand-teal mb-1.5"
                    >
                      {t.appointment.fields.message}
                    </label>
                    <textarea
                      id="appt-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder={t.appointment.fields.messagePlaceholder}
                      className={`${inputBase} border-brand-line focus:border-brand-teal focus:ring-brand-teal/20 resize-y min-h-[104px]`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-coral hover:bg-brand-coral-hover text-white font-semibold text-[15px] py-4 px-7 shadow-coral transition-all hover:-translate-y-0.5 active:translate-y-0 min-h-[54px]"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>{t.appointment.submit}</span>
                  </button>

                  <p className="text-xs text-center text-brand-muted leading-relaxed">
                    {t.appointment.note}
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
