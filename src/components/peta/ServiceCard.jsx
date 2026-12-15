import { Clock, MapPin, CalendarRange, Phone, MessageCircle, Info } from 'lucide-react'
import { useI18n } from '../../i18n'
import { Icon, accentOf } from './ui'
import { CLINIC_PHONE, CLINIC_WHATSAPP } from '../../utils/booking'
import { share } from '../../lib/share'

export function priceLabelOf(service, t, fmtPrice) {
  if (service.negotiable) return t('common.byAgreement')
  if (service.price == null) return t('common.priceOnRequest')
  return `${service.startingFrom ? `${t('common.startingFrom')} ` : ''}${fmtPrice(service.price)}`
}

function Chip({ icon, children, tone = 'muted' }) {
  const cls =
    tone === 'muted'
      ? 'bg-white/6 text-[#C7C7CC] border border-white/8'
      : 'bg-primary/12 text-primary border border-primary/25'
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold ${cls}`}>
      {icon}
      {children}
    </span>
  )
}

export default function ServiceCard({ service, onBook, onOrder, onConsult }) {
  const { t, pick, fmtPrice } = useI18n()
  const a = accentOf(service.accent)
  const isMedicine = service.cat === 'medicine'
  const isEmergency = service.cat === 'emergency'
  const hasAgreement = !!service.negotiable

  const contactDoctor = () => {
    if (onConsult) return onConsult(service)
    const name = pick(service.name)
    share.whatsapp(
      CLINIC_WHATSAPP,
      `${t('common.consultDoctor')} - ${t('brand.name')}\n${t('common.service')}: ${name}`,
    )
  }

  return (
    <article className="card-soft p-4 flex flex-col gap-3 transition-shadow hover:shadow-[0_24px_50px_-32px_rgba(212,175,55,0.55)] hover:border-primary/25">
      <div className="flex items-start gap-3">
        <div className={`w-11 h-11 rounded-xl ${a.soft} ${a.text} grid place-items-center shrink-0 border border-white/8`}>
          <Icon name={service.icon} className="w-[22px] h-[22px]" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-extrabold leading-snug text-white">{pick(service.name)}</h3>
          <p className="mt-1 text-[12.5px] leading-relaxed text-[#A1A1A6]">{pick(service.desc)}</p>
        </div>
      </div>

      {(service.age || service.repeat || service.duration || service.place) && (
        <div className="flex flex-wrap gap-1.5">
          {service.age && <Chip icon={<CalendarRange className="w-3 h-3" />}>{pick(service.age)}</Chip>}
          {service.repeat && <Chip icon={<Clock className="w-3 h-3" />}>{pick(service.repeat)}</Chip>}
          {service.duration && <Chip icon={<Clock className="w-3 h-3" />}>{pick(service.duration)}</Chip>}
          {service.place && (
            <Chip icon={<MapPin className="w-3 h-3" />} tone="primary">
              {t(`loc.${service.place}`)}
            </Chip>
          )}
        </div>
      )}

      {(service.usage || service.dose) && (
        <div className="rounded-xl bg-white/4 border border-white/8 px-3 py-2.5 space-y-1">
          {service.usage && (
            <p className="text-[12px] leading-relaxed">
              <span className="font-bold text-white">{t('order.usage')}: </span>
              <span className="text-[#A1A1A6]">{pick(service.usage)}</span>
            </p>
          )}
          {service.dose && (
            <p className="text-[12px] leading-relaxed">
              <span className="font-bold text-white">{t('order.dose')}: </span>
              <span className="text-[#A1A1A6]">{pick(service.dose)}</span>
            </p>
          )}
        </div>
      )}

      <div className="mt-auto pt-1 flex items-center justify-between gap-2 flex-wrap">
        <div className="min-w-0">
          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#8E8E93]">{t('common.price')}</p>
          <p className={`num text-[15px] font-extrabold ${hasAgreement ? 'text-[#D8CBA6]' : 'text-primary'}`}>
            {priceLabelOf(service, t, fmtPrice)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {hasAgreement && (
            <button
              type="button"
              onClick={contactDoctor}
              className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl border border-[#D8CBA6]/35 text-[#D8CBA6] text-[12.5px] font-bold hover:bg-[#D8CBA6]/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} />
              {t('common.contactDoctor')}
            </button>
          )}
          {isEmergency && (
            <a
              href={`tel:${CLINIC_PHONE}`}
              className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl bg-[#E2657A]/14 text-[#F0918C] border border-[#E2657A]/25 text-[12.5px] font-bold hover:bg-[#E2657A]/22 transition-colors"
            >
              <Phone className="w-4 h-4" strokeWidth={2} />
              {t('common.callNow')}
            </a>
          )}
          <button
            type="button"
            onClick={() => (isMedicine ? onOrder?.(service) : onBook?.(service))}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-primary text-[#0A0A0B] text-[12.5px] font-extrabold shadow-[0_12px_26px_-14px_rgba(212,175,55,0.85)] hover:bg-secondary active:scale-[0.98] transition-all"
          >
            {isMedicine ? t('common.orderNow') : t('common.bookNow')}
          </button>
        </div>
      </div>
    </article>
  )
}

export function ServiceRow({ service, onBook }) {
  const { t, pick, fmtPrice } = useI18n()
  const a = accentOf(service.accent)
  return (
    <button
      type="button"
      onClick={() => onBook?.(service)}
      className="w-full text-start card-soft p-3.5 flex items-center gap-3 hover:border-primary/25 transition-colors"
    >
      <div className={`w-10 h-10 rounded-xl ${a.soft} ${a.text} grid place-items-center shrink-0 border border-white/8`}>
        <Icon name={service.icon} className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13.5px] font-bold text-white truncate">{pick(service.name)}</p>
        <p className="text-[11.5px] text-[#8E8E93]">{t(`cat.${service.cat}`)}</p>
      </div>
      <span className="num text-[12.5px] font-extrabold text-primary shrink-0">
        {priceLabelOf(service, t, fmtPrice)}
      </span>
      <Info className="w-4 h-4 text-[#6E6E73] shrink-0" />
    </button>
  )
}
