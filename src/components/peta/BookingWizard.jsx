import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Check, CalendarCheck, ChevronLeft, ChevronRight, Send, ShieldCheck, PawPrint, User, MapPin } from 'lucide-react'
import { servicePricesQuery } from '../../features/content/prices.functions'
import { mergeServicePrices } from '../../features/admin/rules'
import { useI18n } from '../../i18n'
import { useLiveShared } from '../../lib/useLive'
import { CATEGORIES, DOCTORS, DOCTOR_ANY, SERVICES, SERVICE_BY_ID, CATEGORY_BY_ID } from '../../data/clinic'
import { CLINIC_WHATSAPP, SLOTS, to12h, nextDays } from '../../utils/booking'
import { accentOf } from './ui'
import DoctorAvatar from './DoctorAvatar'
import { share } from '../../lib/share'

const PET_TYPES = [
  { id: 'cat', labelKey: 'pet.cat' },
  { id: 'dog', labelKey: 'pet.dog' },
  { id: 'bird', labelKey: 'pet.bird' },
  { id: 'rabbit', labelKey: 'pet.rabbit' },
  { id: 'other', labelKey: 'pet.other' },
]

/* Medicines are an order (WhatsApp), not an appointment. */
const BOOKABLE_CATS = ['consultation', 'vaccination', 'surgery', 'examination', 'grooming', 'emergency']

const inputBase =
  'w-full h-12 px-3.5 rounded-xl bg-[#1C1C1E] border border-white/12 text-[14px] text-white placeholder:text-[#6E6E73] outline-none focus:border-primary/60 focus:bg-[#232326] transition-colors ring-focus'

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="block text-[12px] font-bold text-white mb-1.5">{label}</span>
      {children}
      {hint && <span className="block mt-1 text-[11px] text-[#8E8E93]">{hint}</span>}
    </label>
  )
}

function StepHead({ n, title, icon: Cmp }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="w-6 h-6 rounded-full bg-primary/15 text-primary grid place-items-center text-[11px] font-extrabold num shrink-0">
        {n}
      </span>
      <Cmp className="w-4 h-4 text-primary shrink-0" strokeWidth={2.2} />
      <h2 className="text-[13.5px] font-extrabold text-white">{title}</h2>
    </div>
  )
}

export default function BookingWizard({ initialService, initialDoctor, onDone }) {
  const { t, pick, fmtPrice, fmtDate, lang } = useI18n()
  const { data: priceRows = [] } = useQuery(servicePricesQuery())
  const services = useMemo(() => mergeServicePrices(SERVICES, priceRows), [priceRows])
  const preset = initialService ? services.find((item) => item.id === initialService) : null

  const [serviceId, setServiceId] = useState(preset?.id || '')
  const [doctorId, setDoctorId] = useState(initialDoctor && initialDoctor !== 'any' ? initialDoctor : 'any')
  const [petType, setPetType] = useState('cat')
  const [petName, setPetName] = useState('')
  const [petAge, setPetAge] = useState('')
  const [petGender, setPetGender] = useState('male')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [location, setLocation] = useState(preset?.place === 'home' ? 'home' : 'clinic')
  const [address, setAddress] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(null)

  const { data: pets } = useLiveShared('pets', { order: '-createdAt' })
  const days = useMemo(() => nextDays(21), [])
  const service = serviceId ? services.find((item) => item.id === serviceId) : null
  const doctor = DOCTORS.find((d) => d.id === doctorId) || DOCTOR_ANY

  const slots = useMemo(() => {
    if (!date) return SLOTS
    const today = new Date()
    const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    if (date !== todayIso) return SLOTS
    const limit = today.getHours() * 60 + today.getMinutes() + 90
    return SLOTS.filter((s) => {
      const [h, m] = s.split(':').map(Number)
      return h * 60 + m >= limit
    })
  }, [date])

  const priceType = service?.negotiable ? 'agreement' : service?.price == null ? 'request' : 'fixed'
  const priceLabel =
    priceType === 'fixed'
      ? fmtPrice(service.price)
      : priceType === 'agreement'
        ? t('common.byAgreement')
        : t('common.priceOnRequest')

  const chooseService = (id) => {
    setServiceId(id)
    const s = services.find((item) => item.id === id)
    if (s?.place === 'home') setLocation('home')
  }

  const choosePet = (pet) => {
    setPetType(pet.type || 'cat')
    setPetName(pet.name || '')
    setPetAge(pet.age || '')
    setPetGender(pet.gender || 'male')
  }

  const buildText = (b) => {
    const lines = [
      `${t('booking.waTitle')}`,
      `${t('booking.fullName')}: ${b.customerName}`,
      `${t('common.phone')}: ${b.phone}`,
      `${t('booking.petType')}: ${t(`pet.${b.petType}`)}`,
      `${t('booking.petName')}: ${b.petName}`,
      `${t('booking.petAge')}: ${b.petAge || '-'}`,
      `${t('booking.petGender')}: ${t(`common.${b.petGender}`)}`,
      `${t('common.service')}: ${pick(b.serviceName)}`,
      `${t('common.doctor')}: ${pick(b.doctorName)}`,
      `${t('common.date')}: ${fmtDate(b.date)}`,
      `${t('common.time')}: ${to12h(b.time, lang)}`,
      `${t('common.location')}: ${t(`loc.${b.location}`)}`,
    ]
    if (b.address) lines.push(`${t('booking.address')}: ${b.address}`)
    lines.push(`${t('common.notes')}: ${b.notes?.trim() || '-'}`)
    lines.push(`${t('booking.ref')}: ${b.ref}`)
    return lines.join('\n')
  }

  const submit = () => {
    setError('')
    if (!serviceId) return setError(t('booking.selectServiceFirst'))
    if (!petName.trim()) return setError(t('booking.requiredHint'))
    if (!date || !time) return setError(t('booking.requiredHint'))
    if (location === 'home' && address.trim().length < 3) return setError(t('booking.requiredHint'))
    if (customerName.trim().length < 2 || phone.replace(/\D/g, '').length < 9) return setError(t('booking.requiredHint'))

    const ref = `PP-${Date.now().toString(36).slice(-5).toUpperCase()}`
    const record = {
      ref,
      category: service?.cat || '',
      categoryLabel: CATEGORY_BY_ID[service?.cat]?.label || null,
      serviceId,
      serviceName: service?.name || { ar: serviceId, en: serviceId },
      price: service?.price ?? null,
      priceType,
      doctorId,
      doctorName: doctor.name,
      petType,
      petName: petName.trim(),
      petAge: petAge.trim(),
      petGender,
      date,
      time,
      location,
      address: address.trim(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      status: 'pending',
      source: 'whatsapp',
    }
    const text = buildText(record)

    // Saves the booking (survives the jump to WhatsApp) and opens WhatsApp with every detail.
    share.whatsappOrder({
      phone: CLINIC_WHATSAPP,
      text,
      collection: 'bookings',
      groupId: 'key:clinic',
      record,
    })
    setSent({ record, text })
  }

  /* ── sent screen ───────────────────────────────────── */
  if (sent) {
    const b = sent.record
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card-soft p-6 text-center rise">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/12 text-primary grid place-items-center mb-4">
            <Check className="w-8 h-8" strokeWidth={2.8} />
          </div>
          <h2 className="text-xl font-extrabold text-white">{t('booking.sentTitle')}</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-primary font-bold">{t('booking.sentText')}</p>
          <p className="mt-2 text-[11.5px] leading-relaxed text-[#A1A1A6]">{t('booking.sentNote')}</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/8 px-4 py-2">
            <span className="text-[11px] font-semibold text-[#8E8E93]">{t('booking.ref')}</span>
            <span className="num text-[13px] font-extrabold text-primary">{b.ref}</span>
          </div>
        </div>

        <div className="card-soft p-4 mt-4 space-y-2.5 text-[13px]">
          <Row label={t('common.service')} value={pick(b.serviceName)} />
          <Row label={t('common.doctor')} value={pick(b.doctorName)} />
          <Row label={t('admin.pet')} value={`${b.petName} · ${t(`pet.${b.petType}`)}`} />
          <Row label={t('admin.when')} value={`${fmtDate(b.date)} · ${to12h(b.time, lang)}`} />
          <Row label={t('common.location')} value={t(`loc.${b.location}`)} />
          <Row label={t('admin.customer')} value={`${b.customerName} · ${b.phone}`} />
          {b.notes && <Row label={t('common.notes')} value={b.notes} />}
        </div>

        <button
          type="button"
          onClick={() => share.whatsapp(CLINIC_WHATSAPP, sent.text)}
          className="mt-4 w-full h-12 rounded-xl bg-[#25D366] text-white text-[14px] font-extrabold flex items-center justify-center gap-2 active:scale-[0.99] transition-transform"
        >
          <WhatsAppGlyph />
          {t('booking.reopen')}
        </button>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onDone?.('bookings')}
            className="h-12 rounded-xl border border-white/12 text-[13.5px] font-bold text-white hover:bg-white/4 transition-colors"
          >
            {t('booking.viewBookings')}
          </button>
          <button
            type="button"
            onClick={() => onDone?.('home')}
            className="h-12 rounded-xl border border-white/12 text-[13.5px] font-bold text-white hover:bg-white/4 transition-colors"
          >
            {t('booking.backHome')}
          </button>
        </div>
      </div>
    )
  }

  /* ── the form ─────────────────────────────────────── */
  return (
    <div className="max-w-2xl mx-auto space-y-3">
      <div className="rounded-2xl border border-primary/25 bg-primary/8 px-3.5 py-2.5 flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-primary shrink-0" strokeWidth={2.2} />
        <p className="text-[11.5px] font-bold text-[#E8C766] leading-snug">{t('booking.noAccount')}</p>
      </div>

      {/* service + doctor */}
      <section className="card-soft p-4">
        <StepHead n={1} title={t('booking.stepService')} icon={CalendarCheck} />
        <div className="space-y-3">
          <Field label={t('common.service')}>
            <select
              className={`${inputBase} appearance-none`}
              value={serviceId}
              onChange={(e) => chooseService(e.target.value)}
            >
              <option value="" className="bg-[#1C1C1E]">
                {t('booking.chooseService')}
              </option>
              {CATEGORIES.filter((c) => BOOKABLE_CATS.includes(c.id)).map((c) => (
                <optgroup key={c.id} label={pick(c.label)} className="bg-[#1C1C1E]">
                  {services.filter((s) => s.cat === c.id).map((s) => (
                    <option key={s.id} value={s.id} className="bg-[#1C1C1E]">
                      {pick(s.name)}
                      {s.price != null
                        ? ` — ${fmtPrice(s.price)}`
                        : s.negotiable
                          ? ` — ${t('common.byAgreement')}`
                          : ''}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>

          {service && (
            <div className="rounded-xl bg-white/4 border border-white/8 p-3">
              <p className="text-[11.5px] leading-relaxed text-[#A1A1A6]">{pick(service.desc)}</p>
              <div className="mt-2 flex items-center gap-2 flex-wrap">
                <span className="num text-[13px] font-extrabold text-primary">{priceLabel}</span>
                {service.duration && (
                  <span className="text-[10.5px] font-bold text-[#8E8E93] rounded-full bg-white/5 px-2 py-0.5">
                    {pick(service.duration)}
                  </span>
                )}
              </div>
            </div>
          )}

          <div>
            <span className="block text-[12px] font-bold text-white mb-1.5">{t('common.doctor')}</span>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setDoctorId('any')}
                className={`w-full text-start rounded-xl border p-2.5 flex items-center gap-2.5 transition-all ${
                  doctorId === 'any' ? 'border-primary/45 bg-primary/8' : 'border-white/8 bg-white/4'
                }`}
              >
                <DoctorAvatar doctor={DOCTOR_ANY} />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-extrabold text-white">{t('booking.anyDoctor')}</p>
                  <p className="text-[10.5px] text-[#8E8E93] truncate">{t('booking.anyDoctorNote')}</p>
                </div>
              </button>
              {DOCTORS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDoctorId(d.id)}
                  className={`w-full text-start rounded-xl border p-2.5 flex items-center gap-2.5 transition-all ${
                    doctorId === d.id ? 'border-primary/45 bg-primary/8' : 'border-white/8 bg-white/4'
                  }`}
                >
                  <DoctorAvatar doctor={d} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-extrabold text-white leading-snug truncate">{pick(d.name)}</p>
                    <p className="text-[10.5px] text-[#8E8E93] truncate">{pick(d.specialty)}</p>
                  </div>
                  <span className="num text-[11.5px] font-bold text-[#E8C766] shrink-0">{d.rating}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* pet */}
      <section className="card-soft p-4">
        <StepHead n={2} title={t('booking.petTitle')} icon={PawPrint} />
        <div className="space-y-3">
          {pets?.length > 0 && (
            <div>
              <p className="text-[11.5px] font-bold text-white mb-1.5">{t('profile.petsTitle')}</p>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {pets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => choosePet(p)}
                    className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11.5px] font-bold text-white hover:border-primary/40 transition-colors"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <span className="block text-[12px] font-bold text-white mb-1.5">{t('booking.petType')}</span>
            <div className="grid grid-cols-5 gap-1.5">
              {PET_TYPES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPetType(p.id)}
                  className={`h-11 rounded-xl text-[11.5px] font-bold border transition-all ${
                    petType === p.id
                      ? 'bg-primary text-[#0A0A0B] border-primary'
                      : 'bg-white/5 text-[#C7C7CC] border-white/10'
                  }`}
                >
                  {t(p.labelKey)}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label={t('booking.petName')}>
              <input
                className={inputBase}
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder={t('booking.petNamePh')}
              />
            </Field>
            <Field label={t('booking.petAge')}>
              <input
                className={inputBase}
                value={petAge}
                onChange={(e) => setPetAge(e.target.value)}
                placeholder={t('booking.petAgePh')}
              />
            </Field>
          </div>
          <div>
            <span className="block text-[12px] font-bold text-white mb-1.5">{t('booking.petGender')}</span>
            <div className="grid grid-cols-2 gap-1.5">
              {['male', 'female'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setPetGender(g)}
                  className={`h-11 rounded-xl text-[12.5px] font-bold border transition-all ${
                    petGender === g
                      ? 'bg-primary text-[#0A0A0B] border-primary'
                      : 'bg-white/5 text-[#C7C7CC] border-white/10'
                  }`}
                >
                  {t(`common.${g}`)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* date & time */}
      <section className="card-soft p-4">
        <StepHead n={3} title={t('booking.stepWhen')} icon={CalendarCheck} />
        <div className="space-y-3">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
            {days.map((d) => {
              const active = date === d.iso
              return (
                <button
                  key={d.iso}
                  type="button"
                  onClick={() => { setDate(d.iso); setTime('') }}
                  className={`shrink-0 w-[62px] rounded-2xl border py-2.5 transition-all ${
                    active
                      ? 'bg-primary text-[#0A0A0B] border-primary shadow-[0_12px_26px_-14px_rgba(212,175,55,0.9)]'
                      : 'bg-white/5 text-[#C7C7CC] border-white/10 hover:border-primary/30'
                  }`}
                >
                  <span className={`block text-[10.5px] font-semibold ${active ? 'text-[#0A0A0B]/75' : 'text-[#8E8E93]'}`}>
                    {new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', { weekday: 'short' }).format(d.date)}
                  </span>
                  <span className="num block text-[16px] font-extrabold leading-tight">{d.date.getDate()}</span>
                  <span className={`block text-[10px] ${active ? 'text-[#0A0A0B]/75' : 'text-[#8E8E93]'}`}>
                    {new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', { month: 'short' }).format(d.date)}
                  </span>
                </button>
              )
            })}
          </div>
          <div>
            <span className="block text-[12px] font-bold text-white mb-1.5">{t('booking.pickTime')}</span>
            {!date ? (
              <p className="text-[12px] text-[#8E8E93]">{t('booking.pickDate')}</p>
            ) : slots.length === 0 ? (
              <p className="text-[12px] text-[#F0918C]">{t('common.noResults')}</p>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setTime(s)}
                    className={`h-10 rounded-xl text-[12px] font-bold border transition-all ${
                      time === s
                        ? 'bg-primary text-[#0A0A0B] border-primary'
                        : 'bg-white/5 text-[#C7C7CC] border-white/10 hover:border-primary/30'
                    }`}
                  >
                    <span className="num">{to12h(s, lang)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* location */}
      <section className="card-soft p-4">
        <StepHead n={4} title={t('booking.locationTitle')} icon={MapPin} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {['clinic', 'home'].map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => setLocation(loc)}
              className={`text-start rounded-2xl border p-3 transition-all ${
                location === loc ? 'border-primary/45 bg-primary/8' : 'border-white/8 bg-white/5'
              }`}
            >
              <p className="text-[13px] font-extrabold text-white">{t(`loc.${loc}`)}</p>
              <p className="mt-0.5 text-[11px] text-[#8E8E93] leading-snug">
                {loc === 'clinic' ? t('home.addressValue') : t('home.why2Text')}
              </p>
            </button>
          ))}
        </div>
        {location === 'home' && (
          <div className="mt-3">
            <Field label={t('booking.address')}>
              <input
                className={inputBase}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t('booking.addressPh')}
              />
            </Field>
          </div>
        )}
      </section>

      {/* contact */}
      <section className="card-soft p-4">
        <StepHead n={5} title={t('booking.contactTitle')} icon={User} />
        <div className="space-y-3">
          <Field label={t('booking.fullName')}>
            <input
              className={inputBase}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={t('booking.namePh')}
            />
          </Field>
          <Field label={`${t('common.phone')} (${t('common.whatsapp')})`}>
            <input
              className={inputBase}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t('booking.phonePh')}
              inputMode="tel"
              dir="ltr"
            />
          </Field>
          <Field label={`${t('booking.notesLabel')} · ${t('common.optional')}`}>
            <textarea
              className={`${inputBase} h-24 py-3 resize-none`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('booking.notesPh')}
            />
          </Field>
        </div>
      </section>

      {error && (
        <p className="rounded-xl bg-[#E2657A]/10 text-[#F0918C] border border-[#E2657A]/25 text-[12px] font-semibold px-3 py-2">
          {error}
        </p>
      )}

      <div className="sticky bottom-0 -mx-4 px-4 py-3 bg-gradient-to-t from-[rgb(var(--color-bg))] via-[rgb(var(--color-bg))] to-transparent">
        <button
          type="button"
          onClick={submit}
          className="w-full h-12 rounded-xl bg-[#25D366] text-white text-[14px] font-extrabold flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.99] transition-all"
        >
          <Send className="w-4 h-4" strokeWidth={2.4} />
          {t('booking.confirmSend')}
        </button>
        <p className="mt-2 text-center text-[10.5px] leading-relaxed text-[#8E8E93]">{t('booking.reviewNote')}</p>
      </div>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/6 pb-2.5 last:border-0">
      <span className="text-[12px] font-semibold text-[#8E8E93] shrink-0">{label}</span>
      <span className="text-end text-[12.5px] font-bold text-white">{value || '-'}</span>
    </div>
  )
}

export function WhatsAppGlyph({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.79-1.67-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.09 3.2 5.06 4.48.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.04 2C6.58 2 2.14 6.44 2.14 11.9c0 1.75.46 3.46 1.32 4.97L2 22l5.28-1.38a9.86 9.86 0 004.76 1.21h.01c5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2zm0 18.05a8.2 8.2 0 01-4.19-1.15l-.3-.18-3.12.82.83-3.05-.2-.31a8.15 8.15 0 01-1.25-4.34c0-4.52 3.68-8.2 8.21-8.2 4.52 0 8.2 3.68 8.2 8.2s-3.68 8.21-8.2 8.21z" />
    </svg>
  )
}
