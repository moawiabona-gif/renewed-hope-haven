import { accentOf } from './ui'

const SIZES = {
  sm: 'w-10 h-10 text-[12px]',
  md: 'w-14 h-14 text-[15px]',
  lg: 'w-20 h-20 text-xl',
}

export default function DoctorAvatar({ doctor, size = 'md', className = '' }) {
  const a = accentOf(doctor?.accent)
  const initials = doctor?.initials || 'PP'
  return (
    <div
      className={`${SIZES[size]} rounded-2xl bg-gradient-to-br ${a.grad} text-[#0A0A0B] font-extrabold grid place-items-center shrink-0 shadow-[0_10px_24px_-14px_rgba(212,175,55,0.8)] ring-1 ring-primary/30 ${className}`}
    >
      <span className="num tracking-wide">{initials}</span>
    </div>
  )
}
