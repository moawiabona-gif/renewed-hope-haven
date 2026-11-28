import { useState } from 'react'
import { ChevronDown, Phone } from 'lucide-react'
import { useI18n } from '../i18n'
import { WhatsAppGlyph } from '../components/peta/BookingWizard'
import { CLINIC_PHONE, CLINIC_WHATSAPP } from '../utils/booking'
import { share } from '../lib/share'

const QA = [1, 2, 3, 4, 5, 6]

export default function Faq() {
  const { t } = useI18n()
  const [open, setOpen] = useState(1)

  return (
    <div className="px-4 md:px-8 pt-4 md:pt-7 pb-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-5">
          <h1 className="text-[22px] md:text-[28px] font-extrabold tracking-tight text-white">{t('faq.title')}</h1>
        </header>

        <div className="space-y-2.5">
          {QA.map((n) => {
            const isOpen = open === n
            return (
              <article key={n} className="card-soft overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? 0 : n)}
                  className="w-full text-start px-4 py-3.5 flex items-start gap-3"
                >
                  <span className="num w-6 h-6 rounded-lg bg-primary/10 text-primary text-[11px] font-extrabold grid place-items-center shrink-0 mt-0.5">
                    {n}
                  </span>
                  <span className="flex-1 text-[13.5px] font-extrabold text-white leading-snug">{t(`faq.q${n}`)}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#6E6E73] mt-0.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 ps-[52px] text-[12.5px] leading-relaxed text-[#A1A1A6]">{t(`faq.a${n}`)}</p>
                )}
              </article>
            )
          })}
        </div>

        <div className="mt-5 rounded-[24px] p-5 card-gold text-white dots">
          <p className="text-[15px] font-extrabold">{t('faq.needHelp')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => share.whatsapp(CLINIC_WHATSAPP, `${t('faq.title')} - ${t('brand.name')}`)}
              className="h-11 px-4 rounded-xl bg-[#25D366] text-white text-[12.5px] font-extrabold inline-flex items-center gap-2"
            >
              <WhatsAppGlyph className="w-4 h-4" />
              {t('faq.contactCta')}
            </button>
            <a
              href={`tel:${CLINIC_PHONE}`}
              className="h-11 px-4 rounded-xl bg-white/6 border border-primary/30 text-primary text-[12.5px] font-extrabold inline-flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4" strokeWidth={2.4} />
              {t('common.callNow')}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
