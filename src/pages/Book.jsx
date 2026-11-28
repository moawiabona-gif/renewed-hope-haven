import { useNavigate, useSearchParams } from '../lib/router-compat'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'
import BookingWizard from '../components/peta/BookingWizard'

export default function Book() {
  const { t, dir } = useI18n()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const service = params.get('service') || ''
  const doctor = params.get('doctor') || ''

  return (
    <div className="px-4 md:px-8 pt-4 md:pt-7 pb-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-4 max-w-2xl mx-auto">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#8E8E93] hover:text-primary transition-colors mb-2"
          >
            <ArrowRight className={`w-3.5 h-3.5 ${dir === 'rtl' ? '' : 'rotate-180'}`} />
            {t('common.back')}
          </button>
          <h1 className="text-[22px] md:text-[28px] font-extrabold tracking-tight text-white">{t('booking.title')}</h1>
          <p className="mt-1 text-[12.5px] text-[#8E8E93]">{t('booking.subtitle')}</p>
        </header>

        <BookingWizard
          key={`${service}-${doctor}`}
          initialService={service || null}
          initialDoctor={doctor || null}
          onDone={(to) => navigate(to === 'bookings' ? '/bookings' : '/')}
        />
      </div>
    </div>
  )
}
