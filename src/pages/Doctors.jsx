import { useNavigate } from '../lib/router-compat'
import { Star, MessageCircle } from 'lucide-react'
import { useI18n } from '../i18n'
import { DOCTORS } from '../data/clinic'
import DoctorAvatar from '../components/peta/DoctorAvatar'
import { WhatsAppGlyph } from '../components/peta/BookingWizard'
import { share } from '../lib/share'
import { CLINIC_WHATSAPP } from '../utils/booking'

export default function Doctors() {
  const { t, pick } = useI18n()
  const navigate = useNavigate()

  return (
    <div className="px-4 md:px-8 pt-4 md:pt-7 pb-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-5">
          <h1 className="text-[22px] md:text-[28px] font-extrabold tracking-tight text-white">{t('doctors.title')}</h1>
          <p className="mt-1 text-[12.5px] text-[#8E8E93]">{t('doctors.subtitle')}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {DOCTORS.map((d, i) => (
            <article
              key={d.id}
              className="card-soft overflow-hidden rise"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className="h-14 bg-gradient-to-r from-primary/12 via-primary/6 to-transparent relative">
                <div className="absolute -bottom-7 start-4">
                  <DoctorAvatar doctor={d} size="lg" className="ring-4 ring-[#0D0D0F]" />
                </div>
                <div className="absolute top-3 end-4 inline-flex items-center gap-1 rounded-full bg-[#141416]/90 border border-primary/25 px-2.5 py-1">
                  <Star className="w-3.5 h-3.5 fill-secondary text-secondary" strokeWidth={1.5} />
                  <span className="num text-[12px] font-extrabold text-white">{d.rating}</span>
                </div>
              </div>
              <div className="px-4 pt-9 pb-4">
                <h2 className="text-[15px] font-extrabold leading-snug text-white">{pick(d.name)}</h2>
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-primary/8 text-primary px-2.5 py-1 text-[11px] font-bold">
                  {pick(d.specialty)}
                </p>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#8E8E93]">{pick(d.bio)}</p>

                <div className="mt-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/book?doctor=${d.id}`)}
                    className="flex-1 h-11 rounded-xl bg-primary text-[#0A0A0B] text-[12.5px] font-extrabold hover:bg-primary/90 active:scale-[0.99] transition-all"
                  >
                    {t('doctors.bookWith')}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      share.whatsapp(
                        CLINIC_WHATSAPP,
                        `${t('common.consultDoctor')} - ${t('brand.name')}\n${t('common.doctor')}: ${pick(d.name)}`,
                      )
                    }
                    className="w-11 h-11 rounded-xl bg-[#25D366]/12 text-[#5FD98A] grid place-items-center hover:bg-[#25D366]/20 transition-colors"
                    aria-label={t('common.consultDoctor')}
                  >
                    <WhatsAppGlyph className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 card-soft p-4 flex items-start gap-3">
          <MessageCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-[12px] leading-relaxed text-[#A1A1A6]">{t('booking.anyDoctorNote')}</p>
        </div>
      </div>
    </div>
  )
}
