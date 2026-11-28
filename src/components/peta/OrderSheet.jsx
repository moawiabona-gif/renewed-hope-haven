import { useState } from 'react'
import { Loader2, Send } from 'lucide-react'
import { useI18n } from '../../i18n'
import { Sheet, Icon, accentOf } from './ui'
import { CLINIC_WHATSAPP, buildOrderMessage } from '../../utils/booking'
import { share } from '../../lib/share'

const inputBase =
  'w-full h-12 px-3.5 rounded-xl bg-[#1C1C1E] border border-white/12 text-[14px] text-white placeholder:text-[#6E6E73] outline-none focus:border-primary/60 focus:bg-[#232326] transition-colors ring-focus'

export default function OrderSheet({ service, onClose }) {
  const { t, pick, fmtPrice, lang } = useI18n()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [qty, setQty] = useState(1)
  const [err, setErr] = useState('')

  if (!service) return null
  const a = accentOf(service.accent)
  const priceLabel = service.price == null ? t('common.priceOnRequest') : fmtPrice(service.price)

  const send = () => {
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 9) {
      setErr(t('booking.requiredHint'))
      return
    }
    setErr('')
    const medicineName = `${pick(service.name)} (${service.name.en})`
    const text = buildOrderMessage(
      { medicineName, priceLabel, qty, name: name.trim(), phone: phone.trim() },
      t,
    )
    share.whatsappOrder({
      phone: CLINIC_WHATSAPP,
      text,
      collection: 'medOrders',
      record: {
        medicineId: service.id,
        medicineName: service.name,
        price: service.price,
        priceLabel,
        qty,
        customerName: name.trim(),
        phone: phone.trim(),
        lang,
      },
    })
    onClose?.()
  }

  return (
    <Sheet open onClose={onClose} title={t('order.title')}>
      <div className="flex items-start gap-3 rounded-2xl bg-white/4 border border-white/8 p-3 mb-4">
        <div className={`w-11 h-11 rounded-xl ${a.soft} ${a.text} grid place-items-center shrink-0`}>
          <Icon name={service.icon} className="w-[22px] h-[22px]" />
        </div>
        <div className="min-w-0">
          <p className="text-[14px] font-extrabold text-white">{pick(service.name)}</p>
          <p className="text-[11.5px] text-[#8E8E93] line-clamp-2">{pick(service.desc)}</p>
          <p className="num mt-1 text-[13px] font-extrabold text-primary">{priceLabel}</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="block">
          <span className="block text-[12px] font-bold text-white mb-1.5">{t('common.name')}</span>
          <input className={inputBase} value={name} onChange={(e) => setName(e.target.value)} placeholder={t('booking.namePh')} />
        </label>
        <label className="block">
          <span className="block text-[12px] font-bold text-white mb-1.5">{t('common.phone')}</span>
          <input
            className={inputBase}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('booking.phonePh')}
            inputMode="tel"
            dir="ltr"
          />
        </label>
        <div>
          <span className="block text-[12px] font-bold text-white mb-1.5">{t('order.qty')}</span>
          <div className="inline-flex items-center rounded-xl border border-white/12 bg-[#1C1C1E] overflow-hidden">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, Number(q) - 1))}
              className="w-11 h-11 text-[18px] font-bold text-white hover:bg-white/8"
            >
              −
            </button>
            <span className="num w-10 text-center text-[15px] font-extrabold">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(20, Number(q) + 1))}
              className="w-11 h-11 text-[18px] font-bold text-white hover:bg-white/8"
            >
              +
            </button>
          </div>
        </div>

        <p className="text-[11.5px] leading-relaxed text-[#8E8E93]">{t('order.note')}</p>
        {err && <p className="rounded-xl bg-[#B8443F]/16 text-[#F0918C] border border-[#E2657A]/25 text-[12px] font-semibold px-3 py-2">{err}</p>}

        <button
          type="button"
          onClick={send}
          className="w-full h-12 rounded-xl bg-primary text-[#0A0A0B] text-[14px] font-extrabold flex items-center justify-center gap-2 hover:bg-secondary active:scale-[0.99] transition-transform"
        >
          <Send className="w-4 h-4" strokeWidth={2.4} />
          {t('order.send')}
        </button>
      </div>
    </Sheet>
  )
}

export function Spinner2() {
  return <Loader2 className="w-4 h-4 animate-spin" />
}
