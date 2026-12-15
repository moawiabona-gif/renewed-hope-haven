import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useSearchParams } from '../lib/router-compat'
import { servicePricesQuery } from '../features/content/prices.functions'
import { mergeServicePrices } from '../features/admin/rules'
import { Search, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { CATEGORIES, SERVICES } from '../data/clinic'
import { Icon, EmptyState } from '../components/peta/ui'
import ServiceCard from '../components/peta/ServiceCard'
import OrderSheet from '../components/peta/OrderSheet'

export default function Services() {
  const { t, pick } = useI18n()
  const { data: priceRows = [] } = useQuery(servicePricesQuery())
  const pricedServices = useMemo(() => mergeServicePrices(SERVICES, priceRows), [priceRows])
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const cat = params.get('cat') || 'all'
  const query = params.get('q') || ''
  const [search, setSearch] = useState(query)
  const [ordering, setOrdering] = useState(null)

  const setCat = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('cat')
    else next.set('cat', id)
    setParams(next, { replace: true })
  }

  const submitSearch = (e) => {
    e.preventDefault()
    const next = new URLSearchParams(params)
    if (search.trim()) next.set('q', search.trim())
    else next.delete('q')
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    const q = query.toLowerCase().trim()
    return pricedServices.filter((s) => {
      if (cat !== 'all' && s.cat !== cat) return false
      if (!q) return true
      const hay = `${s.name.ar} ${s.name.en} ${s.desc.ar} ${s.desc.en}`.toLowerCase()
      return hay.includes(q)
    })
  }, [cat, query, pricedServices])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const s of list) {
      if (!map.has(s.cat)) map.set(s.cat, [])
      map.get(s.cat).push(s)
    }
    return [...map.entries()]
  }, [list])

  return (
    <div className="px-4 md:px-8 pt-4 md:pt-7 pb-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-4">
          <h1 className="text-[22px] md:text-[28px] font-extrabold tracking-tight text-white">{t('services.title')}</h1>
          <p className="mt-1 text-[12.5px] text-[#8E8E93]">{t('services.subtitle')}</p>
        </header>

        <form onSubmit={submitSearch} className="mb-3">
          <div className="flex items-center gap-2 card-soft p-1.5 max-w-xl">
            <Search className="w-4 h-4 ms-2 text-[#8E8E93]" strokeWidth={2.4} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('home.searchPlaceholder')}
              className="flex-1 min-w-0 h-10 bg-transparent text-[13px] text-white placeholder:text-[#6E6E73] outline-none"
            />
            {search && (
              <button type="button" onClick={() => { setSearch(''); const n = new URLSearchParams(params); n.delete('q'); setParams(n, { replace: true }) }} className="w-8 h-8 grid place-items-center rounded-lg text-[#8E8E93] hover:bg-white/5">
                <X className="w-4 h-4" />
              </button>
            )}
            <button type="submit" className="h-10 px-4 rounded-xl bg-primary text-[#0A0A0B] text-[12.5px] font-extrabold">
              {t('common.search')}
            </button>
          </div>
        </form>

        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 mb-4">
          <Tab active={cat === 'all'} onClick={() => setCat('all')} label={t('common.all')} />
          {CATEGORIES.map((c) => (
            <Tab key={c.id} active={cat === c.id} onClick={() => setCat(c.id)} label={pick(c.label)} icon={c.icon} />
          ))}
        </div>

        {query && (
          <p className="mb-3 text-[12px] text-[#8E8E93]">
            {t('services.searchIn')} “{query}” · {list.length}
          </p>
        )}

        {list.length === 0 ? (
          <EmptyState title={t('services.empty')} text={t('common.noResults')} />
        ) : cat === 'all' && !query ? (
          <div className="space-y-7">
            {grouped.map(([catId, items]) => (
              <section key={catId}>
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-[15px] md:text-[17px] font-extrabold text-white">{t(`cat.${catId}`)}</h2>
                  <span className="num text-[11px] font-bold text-[#8E8E93] rounded-full bg-white/5 px-2 py-0.5">
                    {items.length}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {items.map((s) => (
                    <ServiceCard
                      key={s.id}
                      service={s}
                      onBook={(svc) => navigate(`/book?service=${svc.id}`)}
                      onOrder={(svc) => setOrdering(svc)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {list.map((s) => (
              <ServiceCard
                key={s.id}
                service={s}
                onBook={(svc) => navigate(`/book?service=${svc.id}`)}
                onOrder={(svc) => setOrdering(svc)}
              />
            ))}
          </div>
        )}
      </div>

      <OrderSheet service={ordering} onClose={() => setOrdering(null)} />
    </div>
  )
}

function Tab({ active, onClick, label, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[12px] font-bold border transition-all ${
        active
          ? 'bg-primary text-[#0A0A0B] border-primary shadow-[0_10px_20px_-14px_rgba(212,175,55,0.9)]'
          : 'bg-[#141416] text-[#A1A1A6] border-white/10 hover:border-primary/30'
      }`}
    >
      {icon && <Icon name={icon} className="w-3.5 h-3.5" />}
      {label}
    </button>
  )
}
