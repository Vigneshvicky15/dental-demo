import { ArrowLeft, Calendar } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useLanguage } from '../hooks/useLanguage';

export default function NotFound({ onGoHome }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      <header className="px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between max-w-7xl mx-auto w-full">
        <button type="button" onClick={onGoHome} className="focus:outline-none">
          <BrandLogo />
        </button>
        <div className="inline-flex items-center rounded-full bg-white border border-brand-line p-0.5 shadow-sm">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              lang === 'en' ? 'bg-brand-teal text-white' : 'text-brand-muted'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('ta')}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              lang === 'ta' ? 'bg-brand-teal text-white' : 'text-brand-muted'
            }`}
          >
            தமிழ்
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-lg w-full text-center rounded-4xl bg-white border border-brand-line p-8 sm:p-12 shadow-elevated">
          <span className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-brand-mint-soft text-brand-teal font-heading font-bold text-3xl mb-6">
            {t.notFound.code}
          </span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-brand-teal">
            {t.notFound.title}
          </h1>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed mt-3">
            {t.notFound.description}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-teal hover:bg-brand-teal-deep text-white font-semibold text-sm px-6 py-3.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.notFound.ctaHome}</span>
            </button>
            <button
              type="button"
              onClick={() => onGoHome('#book')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-coral hover:bg-brand-coral-hover text-white font-semibold text-sm px-6 py-3.5 shadow-coral transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.notFound.ctaBook}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
