import { useMemo, useState } from 'react'
import { Link } from '../lib/router-compat'
import {
  Plus, Pencil, Trash2, Bell, ChevronDown, Stethoscope,
  Globe, HelpCircle, Phone, Syringe, PawPrint,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'
import { Sheet, EmptyState, Spinner } from '../components/peta/ui'
import Logo from '../components/peta/Logo'
import { CLINIC_PHONE, daysUntil, addDays, isoDate, to12h } from '../utils/booking'
import { SERVICES } from '../data/clinic'

const inputBase =
  'w-full h-12 px-3.5 rounded-xl bg-[#1C1C1E] border border-white/12 text-[14px] text-white placeholder:text-[#6E6E73] outline-none focus:border-primary/60 focus:bg-[#232326] transition-colors ring-focus'

const PET_TYPES = [
  { id: 'cat', labelKey: 'pet.cat' },
  { id: 'dog', labelKey: 'pet.dog' },
  { id: 'bird', labelKey: 'pet.bird' },
  { id: 'rabbit', labelKey: 'pet.rabbit' },
  { id: 'other', labelKey: 'pet.other' },
]

const VACCINES = SERVICES.filter((s) => s.cat === 'vaccination')

const emptyPet = { name: '', type: 'cat', age: '', gender: 'male', breed: '', weight: '', notes: '' }

export default function Profile() {
  const { t, pick, lang, setLang, fmtDate, fmtNum } = useI18n()
  const [petForm, setPetForm] = useState(null) // { mode:'add'|'edit', data }
  const [vaccFor, setVaccFor] = useState(null)
  const [vaccForm, setVaccForm] = useState({ vaccineId: VACCINES[0]?.id, date: isoDate(new Date()) })
  const [openPet, setOpenPet] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [busy, setBusy] = useState(false)

  const { data: pets, loading: petsLoading } = useLiveShared('pets', { order: '-createdAt' })
  const { data: vaccinations } = useLiveShared('vaccinations', { order: '-createdAt' })

  const reminders = useMemo(() => {
    return (vaccinations || [])
      .filter((v) => v.nextDate)
      .map((v) => ({ ...v, days: daysUntil(v.nextDate) }))
      .filter((v) => v.days !== null && v.days <= 30)
      .sort((a, b) => a.days - b.days)
  }, [vaccinations])

  const savePet = async () => {
    if (!petForm?.data.name?.trim()) return
    setBusy(true)
    try {
      const data = { ...petForm.data, name: petForm.data.name.trim() }
      if (petForm.mode === 'edit' && petForm.data.id) {
        await db.updateShared('pets', petForm.data.id, data)
      } else {
        await db.insertShared('pets', data, undefined, { groupId: 'key:clinic', visibleTo: 'creator-and-admin' })
      }
      setPetForm(null)
    } catch {
      /* keep the sheet open */
    }
    setBusy(false)
  }

  const deletePet = async () => {
    if (!confirmDelete) return
    setBusy(true)
    try {
      await db.deleteShared('pets', confirmDelete.id)
    } catch {
      /* ignore */
    }
    setBusy(false)
    setConfirmDelete(null)
  }

  const saveVaccine = async () => {
    if (!vaccFor || !vaccForm.date) return
    setBusy(true)
    try {
      const vax = VACCINES.find((v) => v.id === vaccForm.vaccineId) || VACCINES[0]
      await db.insertShared(
        'vaccinations',
        {
          petId: vaccFor.id,
          petName: vaccFor.name,
          vaccineId: vax.id,
          vaccineName: vax.name,
          date: vaccForm.date,
          nextDate: addDays(vaccForm.date, vax.intervalDays || 365),
        },
        undefined,
        { groupId: 'key:clinic', visibleTo: 'creator-and-admin' },
      )
      setVaccFor(null)
    } catch {
      /* ignore */
    }
    setBusy(false)
  }

  const myVaccinations = (petId) => (vaccinations || []).filter((v) => v.petId === petId)

  return (
    <div className="px-4 md:px-8 pt-4 md:pt-7 pb-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-4">
          <h1 className="text-[22px] md:text-[28px] font-extrabold tracking-tight text-white">{t('profile.title')}</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          {/* main column */}
          <div className="space-y-4 order-2 lg:order-1">
            {reminders.length > 0 && (
              <section className="card-soft p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Bell className="w-4 h-4 text-secondary" strokeWidth={2.4} />
                  <h2 className="text-[14px] font-extrabold text-white">{t('profile.remindersTitle')}</h2>
                </div>
                <div className="space-y-2">
                  {reminders.map((r) => (
                    <div key={r.id} className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/6 px-3 py-2.5">
                      <div className="w-9 h-9 rounded-lg bg-secondary/15 text-[#E8C766] grid place-items-center shrink-0">
                        <Syringe className="w-4 h-4" strokeWidth={2.2} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[12.5px] font-extrabold text-white truncate">
                          {pick(r.vaccineName)} · {r.petName}
                        </p>
                        <p className="text-[11px] text-[#8E8E93]">{fmtDate(r.nextDate)}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-1 text-[10.5px] font-extrabold ${
                          r.days < 0
                            ? 'bg-[#E2657A]/12 text-[#F0918C]'
                            : r.days === 0
                              ? 'bg-secondary/15 text-[#E8C766]'
                              : 'bg-primary/10 text-primary'
                        }`}
                      >
                        {r.days < 0
                          ? t('profile.overdue', { n: Math.abs(r.days) })
                          : r.days === 0
                            ? t('profile.dueToday')
                            : t('profile.dueIn', { n: r.days })}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <div className="flex items-end justify-between gap-3 mb-3">
                <div>
                  <h2 className="text-[17px] font-extrabold text-white">{t('profile.petsTitle')}</h2>
                  <p className="text-[11.5px] text-[#8E8E93]">{t('profile.petsText')}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPetForm({ mode: 'add', data: { ...emptyPet } })}
                  className="h-10 px-3.5 rounded-xl bg-primary text-[#0A0A0B] text-[12px] font-extrabold inline-flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.6} />
                  {t('profile.addPet')}
                </button>
              </div>

              {petsLoading ? (
                <div className="grid place-items-center py-12 text-primary"><Spinner className="w-6 h-6" /></div>
              ) : !pets?.length ? (
                <EmptyState
                  icon={<PawPrint className="w-7 h-7" />}
                  title={t('profile.noPets')}
                  text={t('profile.noPetsText')}
                  action={
                    <button
                      type="button"
                      onClick={() => setPetForm({ mode: 'add', data: { ...emptyPet } })}
                      className="h-11 px-5 rounded-xl bg-primary text-[#0A0A0B] text-[13px] font-extrabold"
                    >
                      {t('profile.addPet')}
                    </button>
                  }
                />
              ) : (
                <div className="space-y-2.5">
                  {pets.map((p) => {
                    const open = openPet === p.id
                    const vax = myVaccinations(p.id)
                    return (
                      <article key={p.id} className="card-soft overflow-hidden">
                        <div className="p-3.5 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setOpenPet(open ? null : p.id)}
                            className="flex-1 min-w-0 flex items-center gap-3 text-start"
                          >
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/15 to-secondary/25 text-primary grid place-items-center shrink-0">
                              <PawPrint className="w-5 h-5" strokeWidth={2.2} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[14px] font-extrabold text-white truncate">{p.name}</p>
                              <p className="text-[11.5px] text-[#8E8E93]">
                                {t(`pet.${p.type || 'other'}`)}
                                {p.age ? ` · ${p.age}` : ''}
                                {p.weight ? ` · ${fmtNum(p.weight)} kg` : ''}
                              </p>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPetForm({ mode: 'edit', data: { ...p } })}
                            className="w-9 h-9 grid place-items-center rounded-lg text-[#A1A1A6] hover:bg-white/5"
                            aria-label={t('common.edit')}
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setOpenPet(open ? null : p.id)}
                            className="w-9 h-9 grid place-items-center rounded-lg text-[#6E6E73]"
                            aria-label={t('common.details')}
                          >
                            <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
                          </button>
                        </div>

                        {open && (
                          <div className="px-3.5 pb-3.5 border-t border-white/6 pt-3">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-[12px] font-extrabold text-white">{t('profile.vaccTitle')}</p>
                              <button
                                type="button"
                                onClick={() => { setVaccFor(p); setVaccForm({ vaccineId: VACCINES[0]?.id, date: isoDate(new Date()) }) }}
                                className="h-8 px-2.5 rounded-lg bg-primary/10 text-primary text-[11px] font-extrabold inline-flex items-center gap-1"
                              >
                                <Plus className="w-3.5 h-3.5" strokeWidth={2.6} />
                                {t('profile.addVaccination')}
                              </button>
                            </div>
                            {vax.length === 0 ? (
                              <p className="text-[11.5px] text-[#8E8E93] py-1">{t('profile.noVacc')}</p>
                            ) : (
                              <div className="space-y-1.5">
                                {vax.map((v) => {
                                  const d = daysUntil(v.nextDate)
                                  return (
                                    <div key={v.id} className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-2">
                                      <Syringe className="w-3.5 h-3.5 text-primary shrink-0" />
                                      <div className="flex-1 min-w-0">
                                        <p className="text-[11.5px] font-bold text-white truncate">{pick(v.vaccineName)}</p>
                                        <p className="text-[10.5px] text-[#8E8E93]">
                                          {fmtDate(v.date)} → {t('profile.nextDose')}: {fmtDate(v.nextDate)}
                                        </p>
                                      </div>
                                      {d !== null && (
                                        <span className={`num shrink-0 text-[10px] font-extrabold ${d < 0 ? 'text-[#F0918C]' : 'text-primary'}`}>
                                          {d < 0 ? `-${Math.abs(d)}` : d}d
                                        </span>
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                            )}
                            {p.notes && (
                              <p className="mt-2 text-[11.5px] leading-relaxed text-[#A1A1A6]">
                                <span className="font-bold">{t('profile.petNotes')}: </span>
                                {p.notes}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => setConfirmDelete(p)}
                              className="mt-3 h-9 px-3 rounded-lg bg-[#E2657A]/10 text-[#F0918C] text-[11.5px] font-bold inline-flex items-center gap-1.5"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              {t('common.delete')}
                            </button>
                          </div>
                        )}
                      </article>
                    )
                  })}
                </div>
              )}
            </section>
          </div>

          {/* side column */}
          <div className="space-y-3 order-1 lg:order-2">
            <section className="card-soft p-4">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#8E8E93] mb-2">{t('profile.languageTitle')}</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLang('ar')}
                  className={`h-10 rounded-xl text-[12.5px] font-bold border transition-all ${
                    lang === 'ar' ? 'bg-primary text-[#0A0A0B] border-primary' : 'bg-white/5 text-[#C7C7CC] border-white/10'
                  }`}
                >
                  {t('profile.arabic')}
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`h-10 rounded-xl text-[12.5px] font-bold border transition-all ${
                    lang === 'en' ? 'bg-primary text-[#0A0A0B] border-primary' : 'bg-white/5 text-[#C7C7CC] border-white/10'
                  }`}
                >
                  {t('profile.english')}
                </button>
              </div>
            </section>

            <section className="card-soft p-1.5">
              <Link to="/faq" className="flex items-center gap-3 h-11 px-3 rounded-xl hover:bg-white/4 transition-colors">
                <HelpCircle className="w-4 h-4 text-[#A1A1A6]" />
                <span className="text-[12.5px] font-bold text-white">{t('profile.faq')}</span>
              </Link>
              <a href={`tel:${CLINIC_PHONE}`} className="flex items-center gap-3 h-11 px-3 rounded-xl hover:bg-white/4 transition-colors">
                <Phone className="w-4 h-4 text-[#A1A1A6]" />
                <span className="text-[12.5px] font-bold text-white">{t('profile.contactUs')}</span>
                <span className="num ms-auto text-[11.5px] text-[#8E8E93]" dir="ltr">{CLINIC_PHONE}</span>
              </a>
            </section>

            <section className="card-soft p-4">
              <div className="flex items-center gap-2 mb-2">
                <Logo size={30} showText={false} />
                <p className="text-[12px] font-extrabold text-white">{t('profile.aboutTitle')}</p>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#8E8E93]">{t('profile.aboutText')}</p>
            </section>
          </div>
        </div>
      </div>

      {/* pet form */}
      <Sheet
        open={!!petForm}
        onClose={() => setPetForm(null)}
        title={petForm?.mode === 'edit' ? t('profile.editPet') : t('profile.addPet')}
      >
        {petForm && (
          <div className="space-y-3">
            <label className="block">
              <span className="block text-[12px] font-bold text-white mb-1.5">{t('booking.petName')}</span>
              <input
                className={inputBase}
                value={petForm.data.name}
                onChange={(e) => setPetForm({ ...petForm, data: { ...petForm.data, name: e.target.value } })}
                placeholder={t('booking.petNamePh')}
              />
            </label>
            <div>
              <span className="block text-[12px] font-bold text-white mb-1.5">{t('booking.petType')}</span>
              <div className="grid grid-cols-5 gap-1.5">
                {PET_TYPES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPetForm({ ...petForm, data: { ...petForm.data, type: p.id } })}
                    className={`h-10 rounded-xl text-[11.5px] font-bold border transition-all ${
                      petForm.data.type === p.id
                        ? 'bg-primary text-[#0A0A0B] border-primary'
                        : 'bg-white/5 text-[#C7C7CC] border-white/10'
                    }`}
                  >
                    {t(p.labelKey)}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="block text-[12px] font-bold text-white mb-1.5">{t('booking.petAge')}</span>
                <input
                  className={inputBase}
                  value={petForm.data.age}
                  onChange={(e) => setPetForm({ ...petForm, data: { ...petForm.data, age: e.target.value } })}
                  placeholder={t('booking.petAgePh')}
                />
              </label>
              <div>
                <span className="block text-[12px] font-bold text-white mb-1.5">{t('booking.petGender')}</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {['male', 'female'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setPetForm({ ...petForm, data: { ...petForm.data, gender: g } })}
                      className={`h-12 rounded-xl text-[12px] font-bold border transition-all ${
                        petForm.data.gender === g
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
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="block text-[12px] font-bold text-white mb-1.5">{t('profile.petBreed')}</span>
                <input
                  className={inputBase}
                  value={petForm.data.breed}
                  onChange={(e) => setPetForm({ ...petForm, data: { ...petForm.data, breed: e.target.value } })}
                />
              </label>
              <label className="block">
                <span className="block text-[12px] font-bold text-white mb-1.5">{t('profile.petWeight')}</span>
                <input
                  className={inputBase}
                  value={petForm.data.weight}
                  onChange={(e) => setPetForm({ ...petForm, data: { ...petForm.data, weight: e.target.value } })}
                  inputMode="decimal"
                  dir="ltr"
                />
              </label>
            </div>
            <label className="block">
              <span className="block text-[12px] font-bold text-white mb-1.5">{t('profile.petNotes')}</span>
              <textarea
                className={`${inputBase} h-20 py-3 resize-none`}
                value={petForm.data.notes}
                onChange={(e) => setPetForm({ ...petForm, data: { ...petForm.data, notes: e.target.value } })}
              />
            </label>
            <button
              type="button"
              onClick={savePet}
              disabled={busy}
              className="w-full h-12 rounded-xl bg-primary text-[#0A0A0B] text-[14px] font-extrabold disabled:opacity-70"
            >
              {busy ? t('common.loading') : t('common.save')}
            </button>
          </div>
        )}
      </Sheet>

      {/* vaccination form */}
      <Sheet open={!!vaccFor} onClose={() => setVaccFor(null)} title={`${t('profile.addVaccination')} · ${vaccFor?.name || ''}`}>
        <div className="space-y-3">
          <div>
            <span className="block text-[12px] font-bold text-white mb-1.5">{t('profile.vaccineLabel')}</span>
            <div className="space-y-1.5 max-h-56 overflow-y-auto">
              {VACCINES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVaccForm({ ...vaccForm, vaccineId: v.id })}
                  className={`w-full text-start rounded-xl border px-3 py-2.5 transition-all ${
                    vaccForm.vaccineId === v.id
                      ? 'border-primary/45 bg-primary/8'
                      : 'border-white/8 bg-white/5'
                  }`}
                >
                  <p className="text-[12.5px] font-bold text-white">{pick(v.name)}</p>
                  <p className="text-[10.5px] text-[#8E8E93]">{pick(v.repeat)}</p>
                </button>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="block text-[12px] font-bold text-white mb-1.5">{t('profile.dateGiven')}</span>
            <input
              type="date"
              className={inputBase}
              value={vaccForm.date}
              onChange={(e) => setVaccForm({ ...vaccForm, date: e.target.value })}
              dir="ltr"
            />
          </label>
          <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#8E8E93]">
            <Stethoscope className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            {t('profile.autoNext')}: {fmtDate(addDays(vaccForm.date, (VACCINES.find((v) => v.id === vaccForm.vaccineId) || {}).intervalDays || 365))}
          </p>
          <button
            type="button"
            onClick={saveVaccine}
            disabled={busy}
            className="w-full h-12 rounded-xl bg-primary text-[#0A0A0B] text-[14px] font-extrabold disabled:opacity-70"
          >
            {busy ? t('common.loading') : t('common.save')}
          </button>
        </div>
      </Sheet>

      {/* delete confirm */}
      <Sheet open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title={t('common.delete')}>
        <p className="text-[13px] leading-relaxed text-[#A1A1A6]">
          {t('profile.deletePetText')} ({confirmDelete?.name})
        </p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setConfirmDelete(null)}
            className="flex-1 h-11 rounded-xl border border-white/12 text-[13px] font-bold text-white"
          >
            {t('common.cancel')}
          </button>
          <button
            type="button"
            onClick={deletePet}
            disabled={busy}
            className="flex-1 h-11 rounded-xl bg-[#B8443F] text-white text-[13px] font-extrabold disabled:opacity-70"
          >
            {t('common.delete')}
          </button>
        </div>
      </Sheet>
    </div>
  )
}
