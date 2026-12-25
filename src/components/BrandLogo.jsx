export default function BrandLogo({ inverted = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 36 : 40}
        height={compact ? 36 : 40}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="18"
          fill={inverted ? '#CFF5E7' : '#0B4F4A'}
        />
        <path
          d="M21.5 18.5C17.2 18.5 14 22.1 14 27.1c0 5.6 2.8 10.6 4.7 16.2 1.2 3.6 2.4 7.7 5.2 7.7 2.5 0 3.2-3.5 4.2-7.1.7-2.6 1.7-4.4 3.9-4.4s3.2 1.8 3.9 4.4c1 3.6 1.7 7.1 4.2 7.1 2.8 0 4-4.1 5.2-7.7 1.9-5.6 4.7-10.6 4.7-16.2 0-5-3.2-8.6-7.5-8.6-3.7 0-6 1.9-8.3 2.7-.8.3-1.6.4-2.2.4s-1.4-.1-2.2-.4c-2.3-.8-4.6-2.7-8.3-2.7Z"
          fill={inverted ? '#0B4F4A' : '#CFF5E7'}
        />
        <circle cx="46" cy="18" r="4.5" fill="#FF6B5E" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-bold tracking-tight ${
            compact ? 'text-[15px]' : 'text-[16px] sm:text-[17px]'
          } ${inverted ? 'text-white' : 'text-brand-teal'}`}
        >
          SmileCare
        </span>
        <span
          className={`text-[10px] sm:text-[10.5px] font-medium tracking-[0.14em] uppercase mt-0.5 ${
            inverted ? 'text-brand-mint/90' : 'text-brand-muted'
          }`}
        >
          Dental Studio
        </span>
      </span>
    </span>
  );
}
