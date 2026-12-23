import { useMemo, useState } from 'react'
import { reveal } from '../utils/reveal'
import { Search, SearchX, X } from 'lucide-react'
import HistoricalCard from '../components/HistoricalCard'
import { exploreCategories, exploreItems } from '../data'
import useLanguage from '../hooks/useLanguage'

const flatten = (field) => (field && typeof field === 'object' ? Object.values(field).join(' ') : field || '')

const searchIndex = exploreItems.map((item) => ({
  item,
  text: [item.title, item.summary, item.role, item.dates, item.details].map(flatten).join(' ').toLowerCase(),
}))

export default function ExploreHistory() {
  const { t } = useLanguage()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return searchIndex
      .filter(({ item, text }) => (category === 'all' || item.category === category) && (!q || text.includes(q)))
      .map(({ item }) => item)
  }, [category, query])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 ref={reveal} data-reveal>{t('explore.title')}</h1>
          <p ref={reveal} data-reveal data-rd style={{ '--rd': '120ms' }}>{t('explore.subtitle')}</p>
        </div>
      </section>

      <section className="container section">
        <div className="toolbar">
          <label className="search" htmlFor="history-search">
            <span className="sr-only">{t('explore.searchLabel')}</span>
            <Search size={18} aria-hidden="true" />
            <input
              id="history-search"
              type="search"
              value={query}
              placeholder={t('explore.searchPlaceholder')}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label={t('explore.clear')}>
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </label>
          <div className="chips" role="group" aria-label={t('explore.title')}>
            {['all', ...exploreCategories].map((c) => (
              <button key={c} type="button" className={category === c ? 'is-active' : ''} aria-pressed={category === c} onClick={(e) => { setCategory(c); e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest' }) }}>
                {t(`explore.categories.${c}`)}
              </button>
            ))}
          </div>
        </div>

        <p className="result-count" role="status">{t('explore.results', { count: results.length })}</p>

        <h2 className="sr-only">{t('explore.listHeading')}</h2>
        {results.length ? (
          <div className="grid grid--cards grid--list">
            {results.map((item) => <HistoricalCard key={`${item.category}-${item.id}`} item={item} />)}
          </div>
        ) : (
          <div className="empty">
            <SearchX size={36} aria-hidden="true" />
            <p>{t('common.noResults')}</p>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => { setQuery(''); setCategory('all') }}>{t('explore.reset')}</button>
          </div>
        )}
      </section>
    </>
  )
}
