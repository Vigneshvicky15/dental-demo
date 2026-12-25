import cleaningImg from '../assets/treatment-cleaning.jpg';
import bracesImg from '../assets/treatment-braces.jpg';
import whiteningImg from '../assets/treatment-whitening.jpg';

const PHOTO_MAP = {
  cleaning: cleaningImg,
  braces: bracesImg,
  whitening: whiteningImg,
};

/**
 * Renders real cohesive photography for Cleaning, Braces & Aligners, and
 * Teeth Whitening, paired with bespoke minimalist studio artwork for
 * Root Canal, Dental Implants, and Kids Dentistry so zero external URLs
 * can break and zero images are ever repeated.
 */
export default function TreatmentVisual({ id, alt, className = '' }) {
  const photo = PHOTO_MAP[id];

  if (photo) {
    return (
      <img
        src={photo}
        alt={alt}
        loading="lazy"
        width="800"
        height="600"
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (id === 'root-canal') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B4F4A] via-[#0F635C] to-[#197D74] ${className}`}
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-mint/15" />
        <div className="absolute -bottom-12 -left-10 w-44 h-44 rounded-full bg-brand-coral/15" />
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 drop-shadow-lg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Minimalist concentric calm pulse rings */}
          <circle cx="140" cy="105" r="78" stroke="#CFF5E7" strokeOpacity="0.18" strokeWidth="1.5" />
          <circle cx="140" cy="105" r="56" stroke="#CFF5E7" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="4 5" />
          {/* Clean minimalist tooth silhouette with gentle root channels */}
          <path
            d="M112 56C97 56 87 68 87 84c0 19 9 34 15 53 4 12 8 27 18 27 9 0 11-12 14-24 2-9 5-15 6-15s4 6 6 15c3 12 5 24 14 24 10 0 14-15 18-27 6-19 15-34 15-53 0-16-10-28-25-28-12 0-19 6-26 9h-4c-7-3-14-9-26-9Z"
            fill="#F7FAF9"
          />
          <path
            d="M126 78c4 10 5 24 2 44m26-44c-4 10-5 24-2 44"
            stroke="#0B4F4A"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeOpacity="0.35"
          />
          <path
            d="M126 78c2 10 2 22 0 38m28-38c-2 10-2 22 0 38"
            stroke="#CFF5E7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Coral gentle focal dot */}
          <circle cx="140" cy="94" r="6" fill="#FF6B5E" />
          <circle cx="140" cy="94" r="12" stroke="#FF6B5E" strokeOpacity="0.4" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (id === 'implants') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#E9FAF3] via-[#D6F3E8] to-[#BCE7D9] ${className}`}
      >
        <div className="absolute -bottom-10 left-0 right-0 h-20 bg-white/55 backdrop-blur-sm" />
        <svg
          viewBox="0 0 280 210"
          className="w-4/5 h-4/5 relative z-10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Minimal frosted pedestal */}
          <ellipse cx="140" cy="170" rx="58" ry="12" fill="#0B4F4A" fillOpacity="0.10" />
          <rect x="92" y="152" width="96" height="16" rx="8" fill="#FFFFFF" />
          {/* Precision crown */}
          <path
            d="M114 48c-11 0-19 10-19 23 0 14 7 25 14 31h62c7-6 14-17 14-31 0-13-8-23-19-23-9 0-16 4-23 6h-6c-7-2-14-6-23-6Z"
            fill="#FFFFFF"
            stroke="#0B4F4A"
            strokeOpacity="0.12"
            strokeWidth="2"
          />
          <path d="M120 62c4-3 10-3 14 0" stroke="#CFF5E7" strokeWidth="4" strokeLinecap="round" />
          {/* Abutment connector */}
          <rect x="122" y="102" width="36" height="12" rx="4" fill="#0B4F4A" fillOpacity="0.88" />
          {/* Clean geometric implant root */}
          <path d="M126 114h28l-4 40h-20l-4-40Z" fill="#0B4F4A" fillOpacity="0.65" />
          <line x1="125" y1="124" x2="155" y2="124" stroke="#CFF5E7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="127" y1="134" x2="153" y2="134" stroke="#CFF5E7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="129" y1="144" x2="151" y2="144" stroke="#CFF5E7" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="195" cy="58" r="5" fill="#FF6B5E" />
          <circle cx="88" cy="118" r="4" fill="#0B4F4A" fillOpacity="0.22" />
        </svg>
      </div>
    );
  }

  // Kids dentistry — warm welcoming pastel studio illustration
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF6F4] via-[#F7FAF9] to-[#DCF5EB] ${className}`}
    >
      <div className="absolute -top-12 -left-12 w-44 h-44 rounded-full bg-brand-mint/55" />
      <div className="absolute -bottom-12 -right-8 w-40 h-40 rounded-full bg-brand-coral/15" />
      <svg
        viewBox="0 0 280 210"
        className="w-4/5 h-4/5 relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Friendly floating clouds */}
        <rect x="46" y="48" width="54" height="18" rx="9" fill="#FFFFFF" />
        <circle cx="66" cy="48" r="10" fill="#FFFFFF" />
        <rect x="186" y="56" width="46" height="15" rx="7.5" fill="#FFFFFF" />
        <circle cx="204" cy="55" r="8" fill="#FFFFFF" />
        {/* Happy friendly smiling tooth */}
        <path
          d="M111 66c-16 0-27 12-27 29 0 18 8 33 15 49 4 11 8 24 17 24 8 0 11-11 14-21 2-8 5-13 10-13s8 5 10 13c3 10 6 21 14 21 9 0 13-13 17-24 7-16 15-31 15-49 0-17-11-29-27-29-12 0-19 6-26 9h-6c-7-3-14-9-26-9Z"
          fill="#FFFFFF"
          stroke="#0B4F4A"
          strokeOpacity="0.14"
          strokeWidth="2.5"
        />
        {/* Gentle happy eyes & smile */}
        <circle cx="122" cy="100" r="3.5" fill="#0B4F4A" />
        <circle cx="158" cy="100" r="3.5" fill="#0B4F4A" />
        <circle cx="113" cy="108" r="5" fill="#FF6B5E" fillOpacity="0.32" />
        <circle cx="167" cy="108" r="5" fill="#FF6B5E" fillOpacity="0.32" />
        <path
          d="M128 111c4 7 20 7 24 0"
          stroke="#0B4F4A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Playful tiny sparkles */}
        <path d="M189 96l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5 2.5-6Z" fill="#FF6B5E" />
        <circle cx="76" cy="116" r="4" fill="#0B4F4A" fillOpacity="0.22" />
        <circle cx="90" cy="134" r="3" fill="#FF6B5E" fillOpacity="0.6" />
      </svg>
    </div>
  );
}
