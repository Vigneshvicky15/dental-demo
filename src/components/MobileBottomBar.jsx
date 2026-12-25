import { Calendar, MessageCircle, Phone } from 'lucide-react';
import clinicConfig from '../config/clinicConfig';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Mandatory Sticky Mobile Bottom Action Bar: CALL | WHATSAPP | BOOK
 * Visible on mobile/small tablets (< md), hidden on desktop.
 */
export default function MobileBottomBar() {
  const { lang, t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  return (
    <nav
      aria-label="Quick mobile actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-brand-line shadow-[0_-8px_28px_rgba(11,79,74,0.10)] safe-bottom"
    >
      <div className="grid grid-cols-3 gap-2 px-3 pt-2.5">
        <a
          href={`tel:${clinicConfig.contact.phoneHref}`}
          aria-label={t.mobileBar.callAria}
          className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-mint-soft active:bg-brand-mint text-brand-teal py-2.5 min-h-[52px] transition-colors"
        >
          <Phone className="w-[19px] h-[19px]" />
          <span className="text-[11px] font-bold tracking-wide leading-none">
            {t.mobileBar.call}
          </span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.mobileBar.whatsappAria}
          className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-teal active:bg-brand-teal-deep text-white py-2.5 min-h-[52px] transition-colors"
        >
          <MessageCircle className="w-[19px] h-[19px] text-brand-mint" />
          <span className="text-[11px] font-bold tracking-wide leading-none">
            {t.mobileBar.whatsapp}
          </span>
        </a>

        <a
          href="#book"
          aria-label={t.mobileBar.bookAria}
          className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-coral active:bg-brand-coral-hover text-white py-2.5 min-h-[52px] shadow-coral transition-colors"
        >
          <Calendar className="w-[19px] h-[19px]" />
          <span className="text-[11px] font-bold tracking-wide leading-none">
            {t.mobileBar.book}
          </span>
        </a>
      </div>
    </nav>
  );
}
