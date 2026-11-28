import { createPortal } from 'react-dom'
import { useEffect } from 'react'
import {
  Stethoscope, Syringe, Pill, Scissors, ScanLine, Sparkles, Siren, CalendarCheck,
  ClipboardList, Home, ShieldCheck, Bug, Droplet, Activity, RefreshCw, Ear, Eye,
  Bone, FlaskConical, HeartPulse, Utensils, Smile, Star, X, Loader2, PawPrint,
} from 'lucide-react'

const ICONS = {
  stethoscope: Stethoscope,
  syringe: Syringe,
  pill: Pill,
  scissors: Scissors,
  scan: ScanLine,
  sparkles: Sparkles,
  siren: Siren,
  'calendar-check': CalendarCheck,
  'clipboard-list': ClipboardList,
  house: Home,
  shield: ShieldCheck,
  bug: Bug,
  droplet: Droplet,
  activity: Activity,
  refresh: RefreshCw,
  ear: Ear,
  eye: Eye,
  bone: Bone,
  tooth: Smile,
  flask: FlaskConical,
  heart: HeartPulse,
  bowl: Utensils,
}

export function Icon({ name, className = 'w-5 h-5', strokeWidth = 1.9 }) {
  const Cmp = ICONS[name] || PawPrint
  return <Cmp className={className} strokeWidth={strokeWidth} />
}

/* One black-and-gold family with a few metallic variations so categories stay
   distinguishable without ever breaking the palette. */
export const ACCENTS = {
  teal: {
    soft: 'bg-primary/12',
    text: 'text-primary',
    solidBg: 'bg-primary',
    grad: 'from-[#D4AF37] to-[#8C6B22]',
    tint: '#D4AF37',
  },
  amber: {
    soft: 'bg-secondary/14',
    text: 'text-[#E8C766]',
    solidBg: 'bg-secondary',
    grad: 'from-[#E8C766] to-[#A8802A]',
    tint: '#E8C766',
  },
  rose: {
    soft: 'bg-[#E2657A]/14',
    text: 'text-[#F0918C]',
    solidBg: 'bg-[#B8443F]',
    grad: 'from-[#C0504A] to-[#7E2A28]',
    tint: '#F0918C',
  },
  violet: {
    soft: 'bg-[#C9B98A]/12',
    text: 'text-[#D8CBA6]',
    solidBg: 'bg-[#B9A57B]',
    grad: 'from-[#C9B98A] to-[#7A6A45]',
    tint: '#D8CBA6',
  },
  sky: {
    soft: 'bg-[#C97C4A]/12',
    text: 'text-[#E0A277]',
    solidBg: 'bg-[#C97C4A]',
    grad: 'from-[#C97C4A] to-[#8A4E2A]',
    tint: '#E0A277',
  },
  slate: {
    soft: 'bg-white/8',
    text: 'text-[#C7C7CC]',
    solidBg: 'bg-[#4A4A50]',
    grad: 'from-[#55555C] to-[#2A2A2E]',
    tint: '#C7C7CC',
  },
}

export const accentOf = (key) => ACCENTS[key] || ACCENTS.teal

export function Stars({ value, className = '' }) {
  if (!value) return null
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <Star className="w-3.5 h-3.5 fill-secondary text-secondary" strokeWidth={1.5} />
      <span className="num text-[13px] font-semibold text-white">{value}</span>
    </span>
  )
}

export function Spinner({ className = 'w-5 h-5' }) {
  return <Loader2 className={`${className} animate-spin`} strokeWidth={2} />
}

export function SectionHead({ title, action, actionLabel, onAction }) {
  return (
    <div className="flex items-end justify-between gap-3 mb-3">
      <h2 className="text-[17px] md:text-xl font-extrabold tracking-tight text-white">{title}</h2>
      {action || (actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="text-[13px] font-bold text-primary hover:text-secondary transition-colors"
        >
          {actionLabel}
        </button>
      ))}
    </div>
  )
}

const STATUS_STYLE = {
  pending: 'bg-secondary/14 text-[#E8C766] border-secondary/30',
  confirmed: 'bg-primary/14 text-primary border-primary/30',
  completed: 'bg-white/8 text-[#C7C7CC] border-white/15',
  cancelled: 'bg-[#B8443F]/16 text-[#F0918C] border-[#E2657A]/30',
}

export function StatusPill({ status, label, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${STATUS_STYLE[status] || STATUS_STYLE.pending} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {label}
    </span>
  )
}

export function Sheet({ open, onClose, title, children, size = 'md' }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') onClose?.() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  const host = (typeof document !== 'undefined' && document.getElementById('app-shell')) || document.body
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      style={{ height: 'var(--visual-height, 100dvh)' }}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-[3px]" onClick={onClose} />
      <div
        className={`relative w-full ${size === 'lg' ? 'md:max-w-2xl' : 'md:max-w-lg'} bg-[#111113] border border-white/10 rounded-t-[28px] md:rounded-[26px] shadow-2xl shadow-black/80 sheet-up overflow-y-auto`}
        style={{ maxHeight: 'calc(var(--visual-height, 100dvh) - 1.25rem)' }}
        dir="inherit"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-[#111113]/96 backdrop-blur border-b border-white/8">
          <h3 className="text-[15px] font-extrabold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 -me-1 rounded-full grid place-items-center text-[#A1A1A6] hover:bg-white/8 hover:text-white transition-colors"
            aria-label="close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="px-5 py-4 pb-7">{children}</div>
      </div>
    </div>,
    host,
  )
}

export function EmptyState({ icon = <PawPrint className="w-7 h-7" />, title, text, action }) {
  return (
    <div className="card-soft px-6 py-10 text-center dots">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/12 text-primary grid place-items-center mb-4">
        {icon}
      </div>
      <p className="text-[15px] font-extrabold text-white">{title}</p>
      {text && <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1A6] max-w-xs mx-auto">{text}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  )
}
