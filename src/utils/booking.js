export const CLINIC_WHATSAPP = '249991518076'
export const CLINIC_PHONE = '+249991518076'

/* Appointment slots — 10:00 to 20:30 every 30 minutes */
export const SLOTS = (() => {
  const out = []
  for (let h = 10; h <= 20; h += 1) {
    out.push(`${String(h).padStart(2, '0')}:00`)
    if (h !== 20) out.push(`${String(h).padStart(2, '0')}:30`)
  }
  return out
})()

export function to12h(hhmm, lang = 'ar') {
  const [hRaw, m] = String(hhmm).split(':')
  const h = Number(hRaw)
  const suffix = h < 12 ? (lang === 'ar' ? 'ص' : 'AM') : (lang === 'ar' ? 'م' : 'PM')
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${m} ${suffix}`
}

export function isoDate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function nextDays(count = 21) {
  const out = []
  const base = new Date()
  base.setHours(0, 0, 0, 0)
  for (let i = 0; i < count; i += 1) {
    const d = new Date(base)
    d.setDate(base.getDate() + i)
    out.push({ iso: isoDate(d), date: d })
  }
  return out
}

export function addDays(iso, days) {
  const d = new Date(`${String(iso).slice(0, 10)}T12:00:00`)
  d.setDate(d.getDate() + Number(days || 0))
  return isoDate(d)
}

export function daysUntil(iso) {
  if (!iso) return null
  const target = new Date(`${String(iso).slice(0, 10)}T12:00:00`)
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  return Math.round((target.getTime() - today.getTime()) / 86400000)
}

export function bookingRef(id) {
  return `PP-${String(id || '').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase() || '000000'}`
}

/* WhatsApp text the clinic receives. Kept plain (no emoji) for wa.me. */
export function buildBookingMessage(b, t, pick) {
  const lines = [
    `${t('brand.name')} - ${t('common.service')}: ${pick(b.serviceName)}`,
    `${t('booking.ref')}: ${b.ref}`,
    '',
    `${t('admin.customer')}: ${b.customerName}`,
    `${t('common.phone')}: ${b.phone}`,
    '',
    `${t('admin.pet')}: ${b.petName} (${pick(b.petTypeLabel)})`,
    `${t('booking.petAge')}: ${b.petAge || '-'} | ${t('booking.petGender')}: ${pick(b.petGenderLabel)}`,
    '',
    `${t('common.doctor')}: ${pick(b.doctorName)}`,
    `${t('admin.when')}: ${b.dateLabel} - ${b.timeLabel}`,
    `${t('common.location')}: ${pick(b.locationLabel)}`,
  ]
  if (b.address) lines.push(`${t('booking.address')}: ${b.address}`)
  if (b.priceNote) lines.push(`${t('common.price')}: ${b.priceNote}`)
  if (b.notes) lines.push('', `${t('common.notes')}: ${b.notes}`)
  return lines.join('\n')
}

export function buildOrderMessage(o, t) {
  return [
    `${t('order.title')} - ${t('brand.name')}`,
    '',
    `${t('common.service')}: ${o.medicineName}`,
    `${t('common.price')}: ${o.priceLabel}`,
    `${t('order.qty')}: ${o.qty}`,
    '',
    `${t('common.name')}: ${o.name}`,
    `${t('common.phone')}: ${o.phone}`,
  ].join('\n')
}
