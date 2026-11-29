import { useMemo, useState } from 'react'
import { useNavigate } from '../lib/router-compat'
import { Search, Phone, ArrowLeft, ArrowRight, ShieldCheck, House, Bell, HeartPulse, Clock, MapPin } from 'lucide-react'
import { useI18n } from '../i18n'
import { useLiveShared } from '../lib/useLive'
import { CATEGORIES, DOCTORS, SERVICES, SERVICE_BY_ID, CATEGORY_BY_ID } from '../data/clinic'
import { CLINIC_PHONE, daysUntil, addDays } from '../utils/booking'
import { Icon, accentOf, SectionHead, Stars } from '../components/peta/ui'
import DoctorAvatar from '../components/peta/DoctorAvatar'
import { WhatsAppGlyph } from '../components/peta/BookingWizard'
import { share } from '../lib/share'
import { CLINIC_WHATSAPP } from '../utils/booking'
import AppSection from '../components/peta/AppSection'
import ShopOffers from '../components/peta/ShopOffers'
import { Button } from '../components/ui/button'

const HERO_IMG =
  'https://api.whacka.app/storage/v1/object/public/app-images/projects/3ffcba02-ca55-4aae-8f0e-c7c758579b11/gen-75b51991-1795876075723.webp'

export default function Home() {
  const { t, pick, fmtPrice, lang, fmtDate } = useI18n()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [suppliesOpen, setSuppliesOpen] = useState(false)
  const { data: vaccinations } = useLiveShared('vaccinations', { order: 'nextDate' })

  const reminder = useMemo(() => {
    if (!vaccinations?.length) return null
    const upcoming = vaccinations
      .filter((v) => v.nextDate && daysUntil(v.nextDate) !== null && daysUntil(v.nextDate) <= 45)
      .sort((a, b) => String(a.nextDate).localeCompare(String(b.nextDate)))
    if (!upcoming.length) return null
    const next = upcoming[0]
    const vax = SERVICE_BY_ID[next.vaccineId]
    return { ...next, days: daysUntil(next.nextDate), vaccineName: vax?.name || next.vaccineName }
  }, [vaccinations])

  const submitSearch = (e) => {
    e.preventDefault()
    navigate(q.trim() ? `/services?q=${encodeURIComponent(q.trim())}` : '/services')
  }

  const offers = [
    { title: 'home.offer1Title', text: 'home.offer1Text', img: null, cat: 'vaccination' },
    { title: 'home.offer2Title', text: 'home.offer2Text', img: null, cat: 'grooming' },
    { title: 'home.offer3Title', text: 'home.offer3Text', img: null, cat: 'consultation' },
  ]

  return (
    <div className="px-4 md:px-8 pt-4 md:pt-7 pb-8">
      <div className="max-w-6xl mx-auto">
        {/* ── hero ─────────────────────────────────── */}
        <section className="rise rounded-[26px] md:rounded-[32px] relative overflow-hidden bg-[#0B0B0D] border border-primary/25 text-white dots">
          <div className="grid md:grid-cols-[1fr_320px] gap-4 items-center p-5 md:p-8">
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/30 backdrop-blur px-3 py-1 text-[10.5px] font-bold tracking-wide text-primary">
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2.2} />
                {t('home.heroKicker')}
              </span>
              <h1 className="mt-3 text-[26px] leading-[1.15] md:text-[38px] md:leading-[1.1] font-extrabold tracking-tight">
                {t('home.heroTitle')}
              </h1>
              <p className="mt-2 text-[12.5px] md:text-[14px] leading-relaxed text-white/85 max-w-md">{t('home.heroText')}</p>

              <form onSubmit={submitSearch} className="mt-4 max-w-md">
                <div className="flex items-center gap-2 rounded-2xl bg-[#101012] border border-white/12 p-1.5 shadow-lg shadow-black/50">
                  <Search className="w-4 h-4 ms-2 text-[#8E8E93]" strokeWidth={2.4} />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={t('home.searchPlaceholder')}
                    className="flex-1 min-w-0 h-9 bg-transparent text-[13px] text-white placeholder:text-[#6E6E73] outline-none"
                  />
                  <button
                    type="submit"
                    className="h-9 px-4 rounded-xl bg-primary text-[#0A0A0B] text-[12.5px] font-extrabold hover:bg-primary/90 transition-colors"
                  >
                    {t('common.search')}
                  </button>
                </div>
              </form>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="h-10 px-4 rounded-xl bg-primary text-[#0A0A0B] text-[12.5px] font-extrabold hover:bg-secondary transition-all active:scale-[0.99]"
                >
                  {t('home.bookVisit')}
                </button>
                <a
                  href={`tel:${CLINIC_PHONE}`}
                  className="h-10 px-4 rounded-xl bg-white/5 border border-white/20 backdrop-blur text-white text-[12.5px] font-extrabold inline-flex items-center gap-1.5 hover:bg-white/12 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" strokeWidth={2.4} />
                  {t('common.callNow')}
                </a>
              </div>
            </div>

            <div className="hidden md:block relative">
              <img
                src={HERO_IMG}
                alt=""
                className="w-full h-[220px] object-cover rounded-3xl shadow-2xl shadow-black/20 ring-1 ring-primary/25"
                loading="lazy"
              />
            </div>
          </div>
          <img src={HERO_IMG} alt="" className="md:hidden w-full h-32 object-cover opacity-90" loading="lazy" />
        </section>

        <AppSection />

        {/* ── reminder ─────────────────────────────── */}
        {reminder && (
          <div className="mt-4 rise" style={{ animationDelay: '60ms' }}>
            <div className="card-soft p-3.5 flex items-center gap-3 border-s-4 border-s-secondary">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-[#E8C766] grid place-items-center shrink-0">
                <Bell className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-extrabold text-white">
                  {t('home.reminderTitle')} · {reminder.petName}
                </p>
                <p className="text-[11.5px] text-[#A1A1A6] truncate">
                  {pick(reminder.vaccineName)} ·{' '}
                  {reminder.days <= 0
                    ? t('profile.dueToday')
                    : t('profile.dueIn', { n: reminder.days })} · {fmtDate(reminder.nextDate)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/book?service=${reminder.vaccineId || 'vax-booster'}`)}
                className="h-9 px-3 rounded-lg bg-primary text-[#0A0A0B] text-[11.5px] font-extrabold shrink-0"
              >
                {t('home.reminderCta')}
              </button>
            </div>
          </div>
        )}

        {/* ── categories ───────────────────────────── */}
        <section className="mt-6" aria-label={t('home.categoriesTitle')}>
          <SectionHead title={t('home.categoriesTitle')} />
          <div className="grid grid-cols-4 md:grid-cols-7 gap-2 md:gap-3">
            {CATEGORIES.map((c, i) => {
              const a = accentOf(c.accent)
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => navigate(`/services?cat=${c.id}`)}
                  className="rise card-soft p-2.5 md:p-3 flex flex-col items-center gap-1.5 text-center hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-24px_rgba(212,175,55,0.45)] transition-all"
                  style={{ animationDelay: `${80 + i * 40}ms` }}
                >
                  <span className={`w-10 h-10 rounded-xl ${a.soft} ${a.text} grid place-items-center`}>
                    <Icon name={c.icon} className="w-5 h-5" />
                  </span>
                  <span className="text-[10.5px] md:text-[11.5px] font-bold leading-tight text-white">
                    {pick(c.label)}
                  </span>
                </button>
              )
            })}
            <Button
              type="button"
              variant="outline"
              aria-expanded={suppliesOpen}
              aria-controls="supplies-view"
              onClick={() => setSuppliesOpen((open) => !open)}
              className="card-soft h-auto min-w-0 whitespace-normal p-2.5 md:p-3 flex flex-col items-center gap-1.5 text-center text-foreground hover:-translate-y-0.5 hover:bg-card hover:text-foreground transition-all"
            >
              <span className="w-10 h-10 rounded-xl bg-primary/12 text-primary grid place-items-center">
                <Icon name="bone" className="w-5 h-5" />
              </span>
              <span className="text-[10.5px] md:text-[11.5px] font-bold leading-tight">المستلزمات</span>
            </Button>
          </div>
          <div id="supplies-view" hidden={!suppliesOpen}>
            {suppliesOpen && <ShopOffers />}
          </div>
        </section>

        {/* ── doctors ──────────────────────────────── */}
        <section className="mt-7">
          <SectionHead title={t('home.doctorsTitle')} actionLabel={t('common.viewAll')} onAction={() => navigate('/doctors')} />
          <p className="-mt-2 mb-3 text-[12px] text-[#8E8E93]">{t('home.doctorsText')}</p>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
            {DOCTORS.map((d) => (
              <div key={d.id} className="snap-start shrink-0 w-[230px] card-soft p-3.5 flex flex-col">
                <div className="flex items-center gap-2.5">
                  <DoctorAvatar doctor={d} />
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-extrabold leading-snug text-white line-clamp-2">{pick(d.name)}</p>
                    <Stars value={d.rating} className="mt-1" />
                  </div>
                </div>
                <p className="mt-2 text-[11.5px] text-[#8E8E93] leading-relaxed line-clamp-2">{pick(d.specialty)}</p>
                <button
                  type="button"
                  onClick={() => navigate(`/book?doctor=${d.id}`)}
                  className="mt-3 h-9 rounded-lg bg-primary/10 text-primary text-[11.5px] font-extrabold hover:bg-primary/15 transition-colors"
                >
                  {t('doctors.bookWith')}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ── offers ───────────────────────────────── */}
        <section className="mt-7">
          <SectionHead title={t('home.offersTitle')} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {offers.map((o, i) => (
              <button
                key={o.title}
                type="button"
                onClick={() => navigate(`/services?cat=${o.cat}`)}
                className="text-start rounded-2xl p-4 bg-gradient-to-br from-primary/12 to-primary/3 border border-primary/25 hover:border-primary/50 transition-colors"
              >
                <span className="text-[10px] font-extrabold tracking-widest text-[#E8C766] uppercase">0{i + 1}</span>
                <p className="mt-1 text-[13.5px] font-extrabold text-white leading-snug">{t(o.title)}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[#A1A1A6]">{t(o.text)}</p>
              </button>
            ))}
          </div>
        </section>

        {/* ── emergency ────────────────────────────── */}
        <section className="mt-7">
          <div className="rounded-[24px] p-4 md:p-5 bg-[#E2657A]/10 border border-[#E2657A]/20 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-11 h-11 rounded-xl bg-[#E2657A] text-white grid place-items-center shrink-0 pulse-soft">
                <HeartPulse className="w-5 h-5" strokeWidth={2.4} />
              </div>
              <div>
                <p className="text-[13.5px] font-extrabold text-white">{t('home.emergencyTitle')}</p>
                <p className="text-[11.5px] text-[#F0918C] leading-relaxed">{t('home.emergencyText')}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a
                href={`tel:${CLINIC_PHONE}`}
                className="h-10 px-4 rounded-xl bg-[#E2657A] text-white text-[12.5px] font-extrabold inline-flex items-center gap-1.5 hover:brightness-105 transition-all"
              >
                <Phone className="w-3.5 h-3.5" strokeWidth={2.4} />
                {t('home.emergencyCta')}
              </a>
              <button
                type="button"
                onClick={() => share.whatsapp(CLINIC_WHATSAPP, `${t('home.emergencyTitle')} - ${t('brand.name')}`)}
                className="h-10 px-4 rounded-xl bg-white/5 text-[#F0918C] border border-[#E2657A]/30 text-[12.5px] font-extrabold inline-flex items-center gap-1.5 hover:bg-white/10 transition-colors"
              >
                <WhatsAppGlyph className="w-3.5 h-3.5" />
                {t('common.whatsapp')}
              </button>
            </div>
          </div>
        </section>

        {/* ── why us ───────────────────────────────── */}
        <section className="mt-7">
          <SectionHead title={t('home.whyTitle')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: <ShieldCheck className="w-5 h-5" />, tKey: 'home.why1', dKey: 'home.why1Text' },
              { icon: <House className="w-5 h-5" />, tKey: 'home.why2', dKey: 'home.why2Text' },
              { icon: <Bell className="w-5 h-5" />, tKey: 'home.why3', dKey: 'home.why3Text' },
              { icon: <WhatsAppGlyph className="w-5 h-5" />, tKey: 'home.why4', dKey: 'home.why4Text' },
            ].map((f) => (
              <div key={f.tKey} className="card-soft p-3.5 flex items-start gap-3">
                <span className="w-9 h-9 rounded-lg bg-primary/10 text-primary grid place-items-center shrink-0">{f.icon}</span>
                <div>
                  <p className="text-[13px] font-extrabold text-white">{t(f.tKey)}</p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#8E8E93]">{t(f.dKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── info ─────────────────────────────────── */}
        <section className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-3">
          <InfoTile icon={<Clock className="w-4 h-4" />} title={t('home.hoursTitle')} value={t('home.hoursValue')} />
          <InfoTile icon={<MapPin className="w-4 h-4" />} title={t('home.addressTitle')} value={t('home.addressValue')} />
          <InfoTile
            icon={<Phone className="w-4 h-4" />}
            title={t('home.phoneTitle')}
            value={CLINIC_PHONE}
            ltr
          />
        </section>
      </div>
    </div>
  )
}

function InfoTile({ icon, title, value, ltr }) {
  return (
    <div className="card-soft p-3.5 flex items-start gap-3">
      <span className="w-9 h-9 rounded-lg bg-white/5 text-[#C7C7CC] grid place-items-center shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[#8E8E93]">{title}</p>
        <p className={`mt-0.5 text-[12.5px] font-bold text-white ${ltr ? 'num' : ''}`} dir={ltr ? 'ltr' : undefined}>
          {value}
        </p>
      </div>
    </div>
  )
}
