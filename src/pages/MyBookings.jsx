import { useMemo, useState } from 'react'
import { useNavigate } from '../lib/router-compat'
import { CalendarCheck, Phone, ChevronDown, X, ShieldCheck } from 'lucide-react'
import { useI18n } from '../i18n'
import { useLiveShared } from '../lib/useLive'
import { db } from '../lib/db'
import { EmptyState, StatusPill, Sheet, Spinner } from '../components/peta/ui'
import { WhatsAppGlyph } from '../components/peta/BookingWizard'
import { CLINIC_PHONE, CLINIC_WHATSAPP, to12h, buildBookingMessage } from '../utils/booking'
import { share } from '../lib/share'

const FILTERS = ['all', 'pending', 'confirmed', 'completed', 'cancelled']

export default function MyBookings() {
  const { t, pick, fmtPrice, fmtDate, lang } = useI18n()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')
  const [openId, setOpenId] = useState(null)
  const [cancelTarget, setCancelTarget] = useState(null)
  const [busy, setBusy] = useState(false)
  const { data: bookings, loading } = useLiveShared('bookings', { order: '-createdAt' })

  const list = useMemo(() => {
    const rows = (bookings || []).filter((b) => (filter === 'all' ? true : b.status === filter))
    return rows
  }, [bookings, filter])

  const cancel = async () => {
    if (!cancelTarget) return
    setBusy(true)
    try {
      await db.updateShared('bookings', cancelTarget.id, { status: 'cancelled' })
      setCancelTarget(null)
    } catch {
      /* surfaced by the row staying put */
    }
    setBusy(false)
  }

  const messageFor = (b) =>
    buildBookingMessage(
      {
        ...b,
        serviceName: b.serviceName,
        customerName: b.customerName,
        phone: b.phone,
        petTypeLabel: { ar: t(`pet.${b.petType}`), en: t(`pet.${b.petType}`) },
        petGenderLabel: { ar: t(`common.${b.petGender}`), en: t(`common.${b.petGender}`) },
        doctorName: b.doctorName,
        dateLabel: fmtDate(b.date),
        timeLabel: to12h(b.time, lang),
        locationLabel: { ar: t(`loc.${b.location}`), en: t(`loc.${b.location}`) },
        priceNote:
          b.priceType === 'fixed'
            ? fmtPrice(b.price)
            : b.priceType === 'agreement'
              ? t('common.byAgreement')
              : t('common.priceOnRequest'),
      },
      t,
      pick,
    )

  return (
    <div className="px-4 md:px-8 pt-4 md:pt-7 pb-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-4">
          <h1 className="text-[22px] md:text-[28px] font-extrabold tracking-tight text-white">{t('bookings.title')}</h1>
          <p className="mt-1 text-[12.5px] text-[#8E8E93]">{t('bookings.subtitle')}</p>
        </header>

        <div className="mb-4 rounded-2xl border border-primary/25 bg-primary/8 px-3.5 py-2.5 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" strokeWidth={2.2} />
          <p className="text-[11.5px] font-bold text-[#E8C766] leading-snug">{t('bookings.guestNote')}</p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 mb-4">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`shrink-0 h-9 px-3.5 rounded-full text-[12px] font-bold border transition-all ${
                filter === f
                  ? 'bg-primary text-[#0A0A0B] border-primary'
                  : 'bg-[#141416] text-[#A1A1A6] border-white/10 hover:border-primary/30'
              }`}
            >
              {f === 'all' ? t('common.all') : t(`status.${f}`)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid place-items-center py-16 text-primary"><Spinner className="w-6 h-6" /></div>
        ) : list.length === 0 ? (
          <EmptyState
            icon={<CalendarCheck className="w-7 h-7" />}
            title={t('bookings.empty')}
            text={t('bookings.emptyText')}
            action={
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="h-11 px-5 rounded-xl bg-primary text-[#0A0A0B] text-[13px] font-extrabold"
              >
                {t('common.bookNow')}
              </button>
            }
          />
        ) : (
          <div className="space-y-3">
            {list.map((b) => {
              const open = openId === b.id
              const canCancel = b.status === 'pending' || b.status === 'confirmed'
              return (
                <article key={b.id} className="card-soft overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : b.id)}
                    className="w-full text-start p-4 flex items-start gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <StatusPill status={b.status} label={t(`status.${b.status}`)} />
                        <span className="num text-[10.5px] font-bold text-[#8E8E93]">{b.ref}</span>
                      </div>
                      <p className="mt-2 text-[14px] font-extrabold text-white leading-snug">{pick(b.serviceName)}</p>
                      <p className="mt-0.5 text-[11.5px] text-[#8E8E93]">
                        {fmtDate(b.date)} · {to12h(b.time, lang)} · {t(`loc.${b.location}`)}
                      </p>
                      <p className="mt-1 text-[11.5px] text-[#A1A1A6]">
                        {t('common.doctor')}: <span className="font-bold">{pick(b.doctorName)}</span> · {b.petName}
                      </p>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-[#6E6E73] mt-1 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>

                  {open && (
                    <div className="px-4 pb-4 -mt-1 border-t border-white/6 pt-3 space-y-2 text-[12.5px]">
                      <Det label={t('admin.pet')} value={`${b.petName} · ${t(`pet.${b.petType}`)} · ${t(`common.${b.petGender}`)}`} />
                      {b.petAge && <Det label={t('booking.petAge')} value={b.petAge} />}
                      <Det label={t('common.location')} value={t(`loc.${b.location}`)} />
                      {b.address && <Det label={t('booking.address')} value={b.address} />}
                      <Det label={t('admin.customer')} value={`${b.customerName} · ${b.phone}`} />
                      {b.notes && <Det label={t('common.notes')} value={b.notes} />}
                      <Det
                        label={t('common.price')}
                        value={
                          b.priceType === 'fixed'
                            ? fmtPrice(b.price)
                            : b.priceType === 'agreement'
                              ? t('common.byAgreement')
                              : t('common.priceOnRequest')
                        }
                      />

                      <div className="pt-2 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => share.whatsapp(CLINIC_WHATSAPP, messageFor(b))}
                          className="h-10 px-3.5 rounded-xl bg-[#25D366]/12 text-[#5FD98A] text-[12px] font-extrabold inline-flex items-center gap-1.5"
                        >
                          <WhatsAppGlyph className="w-3.5 h-3.5" />
                          {t('bookings.sendWhatsapp')}
                        </button>
                        <a
                          href={`tel:${CLINIC_PHONE}`}
                          className="h-10 px-3.5 rounded-xl bg-white/5 text-[#C7C7CC] text-[12px] font-extrabold inline-flex items-center gap-1.5"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          {t('common.call')}
                        </a>
                        {canCancel && (
                          <button
                            type="button"
                            onClick={() => setCancelTarget(b)}
                            className="h-10 px-3.5 rounded-xl bg-[#E2657A]/10 text-[#F0918C] text-[12px] font-extrabold inline-flex items-center gap-1.5"
                          >
                            <X className="w-3.5 h-3.5" />
                            {t('common.cancel')}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}
      </div>

      <Sheet open={!!cancelTarget} onClose={() => setCancelTarget(null)} title={t('bookings.cancelTitle')}>
        <p className="text-[13px] leading-relaxed text-[#A1A1A6]">{t('bookings.cancelText')}</p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setCancelTarget(null)}
            className="flex-1 h-11 rounded-xl border border-white/12 text-[13px] font-bold text-white"
          >
            {t('common.back')}
          </button>
          <button
            type="button"
            onClick={cancel}
            disabled={busy}
            className="flex-1 h-11 rounded-xl bg-[#B8443F] text-white text-[13px] font-extrabold disabled:opacity-70"
          >
            {busy ? t('common.loading') : t('common.confirm')}
          </button>
        </div>
      </Sheet>
    </div>
  )
}

function Det({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-[11.5px] font-semibold text-[#8E8E93] shrink-0">{label}</span>
      <span className="text-end text-[12.5px] font-bold text-white">{value}</span>
    </div>
  )
}
