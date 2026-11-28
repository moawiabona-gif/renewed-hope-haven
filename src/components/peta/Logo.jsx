import { useI18n } from '../../i18n'

function Mark({ size, idPrefix = 'pp' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id={`${idPrefix}Gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6E6B4" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8C6B22" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="14" fill="#0A0A0B" />
      <rect x="1.75" y="1.75" width="44.5" height="44.5" rx="13.25" fill="none" stroke={`url(#${idPrefix}Gold)`} strokeOpacity="0.55" strokeWidth="1.2" />
      <g fill={`url(#${idPrefix}Gold)`}>
        <ellipse cx="17.4" cy="19.4" rx="3.5" ry="4.3" />
        <ellipse cx="24" cy="16.9" rx="3.5" ry="4.5" />
        <ellipse cx="30.6" cy="19.4" rx="3.5" ry="4.3" />
        <path d="M24 24.2c4.6 0 8.4 3.3 8.4 7 0 3.4-3 5.4-8.4 5.4s-8.4-2-8.4-5.4c0-3.7 3.8-7 8.4-7z" />
      </g>
      <path
        d="M24 28.6h-3.2l-1.7 3.4-2-5.6-1.5 2.2h-2.1"
        fill="none"
        stroke="#0A0A0B"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Logo({ size = 40, showText = true, className = '' }) {
  const { lang } = useI18n()
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Mark size={size} />
      {showText && (
        <div className="leading-none">
          <div className="text-[17px] font-extrabold tracking-tight text-white">
            {lang === 'ar' ? 'بيتا بيتس' : 'Peta Pets'}
          </div>
          <div className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-primary/80 mt-1">
            {lang === 'ar' ? 'Peta Pets' : 'Veterinary Clinic'}
          </div>
        </div>
      )}
    </div>
  )
}

export function LogoMark({ size = 22 }) {
  return <Mark size={size} idPrefix="ppSm" />
}
