import { NavLink, useLocation } from '../../lib/router-compat'
import { Home, LayoutGrid, Stethoscope, CalendarCheck, User, Phone, Globe, ShoppingBag, LayoutDashboard, LogIn } from 'lucide-react'
import { useI18n } from '../../i18n'
import { useAccountAuth } from '@/features/account/AuthProvider'
import { accountCopy } from '@/features/account/copy'
import Logo from './Logo'
import { CLINIC_PHONE } from '../../utils/booking'

const TABS = [
  { to: '/', key: 'nav.home', icon: Home, end: true },
  { to: '/services', key: 'nav.services', icon: LayoutGrid },
  { to: '/doctors', key: 'nav.doctors', icon: Stethoscope },
  { to: '/bookings', key: 'nav.bookings', icon: CalendarCheck },
  { to: '/profile', key: 'nav.profile', icon: User },
]

export function LangToggle({ className = '' }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div className={`inline-flex h-9 items-center gap-1 rounded-full border border-white/12 bg-white/5 px-2 text-[11px] font-extrabold text-white ${className}`} aria-label={t('profile.languageTitle')}>
      <Globe className="w-3.5 h-3.5 text-primary" strokeWidth={2.2} />
      <button type="button" onClick={() => setLang('ar')} className={lang === 'ar' ? 'text-primary' : 'text-white'}>عربي</button>
      <span className="text-[#6E6E73]">|</span>
      <button type="button" onClick={() => setLang('en')} className={lang === 'en' ? 'text-primary' : 'text-white'}>English</button>
    </div>
  )
}

export function BottomBar() {
  const { t } = useI18n()
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 pb-[env(safe-area-inset-bottom,0px)] bg-[#0b0b0d]/94 backdrop-blur-xl border-t border-white/8">
      <div className="flex items-stretch">
        {TABS.map(({ to, key, icon: Cmp, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-1 pt-2.5 pb-2 min-h-[58px] transition-colors ${
                isActive ? 'text-primary' : 'text-[#6E6E73]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Cmp className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-[10px] ${isActive ? 'font-extrabold' : 'font-semibold'}`}>{t(key)}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export function Sidebar() {
  const { t, lang } = useI18n()
  const { pathname } = useLocation()
  const { user } = useAccountAuth()
  const c = accountCopy(lang)
  return (
    <aside className="hidden md:flex md:w-[248px] shrink-0 flex-col border-e border-white/8 bg-[#0c0c0e] px-4 py-6 pt-[calc(1.5rem+env(safe-area-inset-top))]">
      <div className="px-1 mb-7">
        <Logo size={40} />
      </div>
      <nav className="space-y-1">
        {TABS.map(({ to, key, icon: Cmp, end }) => {
          const active = end ? pathname === to : pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={`flex items-center gap-3 h-11 px-3 rounded-xl text-[13.5px] font-bold transition-colors ${
                active
                  ? 'bg-primary/12 text-primary border border-primary/25'
                  : 'border border-transparent text-[#A1A1A6] hover:bg-white/5 hover:text-white'
              }`}
            >
              <Cmp className="w-[18px] h-[18px]" strokeWidth={active ? 2.5 : 2} />
              {t(key)}
            </NavLink>
          )
        })}
      </nav>
      <nav className="mt-5 space-y-1 border-t border-white/8 pt-4" aria-label={c.dashboard}>
        <NavLink to="/store" className={`flex items-center gap-3 h-11 px-3 rounded-xl text-[13.5px] font-bold ${pathname.startsWith('/store') ? 'bg-primary/12 text-primary border border-primary/25' : 'border border-transparent text-[#A1A1A6] hover:bg-white/5 hover:text-white'}`}><ShoppingBag className="w-[18px] h-[18px]" />{c.store}</NavLink>
        <NavLink to={user ? '/dashboard' : '/auth'} className={`flex items-center gap-3 h-11 px-3 rounded-xl text-[13.5px] font-bold ${pathname.startsWith(user ? '/dashboard' : '/auth') ? 'bg-primary/12 text-primary border border-primary/25' : 'border border-transparent text-[#A1A1A6] hover:bg-white/5 hover:text-white'}`}>{user ? <LayoutDashboard className="w-[18px] h-[18px]" /> : <LogIn className="w-[18px] h-[18px]" />}{user ? c.dashboard : c.login}</NavLink>
      </nav>

      <div className="mt-auto space-y-2">
        <a
          href={`tel:${CLINIC_PHONE}`}
          className="flex items-center gap-2 h-11 px-3 rounded-xl bg-[#B8443F]/14 border border-[#E2657A]/25 text-[#F0918C] text-[13px] font-extrabold hover:bg-[#B8443F]/22 transition-colors"
        >
          <Phone className="w-4 h-4" strokeWidth={2.4} />
          {t('common.callNow')}
        </a>
        <div className="rounded-2xl bg-white/5 border border-white/8 p-3">
          <p className="text-[11px] font-bold text-white">{t('home.hoursTitle')}</p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#8E8E93]">{t('home.hoursValue')}</p>
        </div>
      </div>
    </aside>
  )
}
