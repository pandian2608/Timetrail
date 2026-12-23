import { useMemo } from 'react'
import { reveal } from '../utils/reveal'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import HistoricalCard from '../components/HistoricalCard'
import { events, periods, civilizations } from '../data'
import useLanguage from '../hooks/useLanguage'

export default function Timeline() {
  const { t, tr } = useLanguage()
  const [params, setParams] = useSearchParams()
  const eraId = params.get('era')
  const index = Math.max(0, periods.findIndex((p) => p.id === eraId))
  const period = periods[index]

  const related = useMemo(
    () => [...civilizations, ...events].filter((e) => e.period === period.id),
    [period.id],
  )
  const go = (i) => {
    const next = Math.min(periods.length - 1, Math.max(0, i))
    setParams({ era: periods[next].id }, { replace: true })
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 ref={reveal} data-reveal>{t('timeline.title')}</h1>
          <p ref={reveal} data-reveal data-rd style={{ '--rd': '120ms' }}>{t('timeline.subtitle')}</p>
        </div>
      </section>

      <section className="container section">
        <ol className="rail" aria-label={t('timeline.title')} style={{ '--p': index / (periods.length - 1) }}>
          {periods.map((p, i) => (
            <li key={p.id} className={i === index ? 'is-active' : i < index ? 'is-past' : ''}>
              <button type="button" onClick={() => go(i)} aria-current={i === index ? 'step' : undefined}>
                <span className="rail__dot" aria-hidden="true" />
                <span className="rail__text">
                  <span className="rail__years">{tr(p.years)}</span>
                  <span className="rail__title">{tr(p.title)}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <article className="era" key={period.id} aria-live="polite">
          <SmartImage imageKey={period.image} alt={tr(period.title)} className="era__image" eager />
          <div className="era__body">
            <p className="era__kicker">{t('timeline.era')} {period.order} / {periods.length}</p>
            <h2>{tr(period.title)}</h2>
            <p className="era__years">{tr(period.years)}</p>
            <p>{tr(period.summary)}</p>
            {period.legacy && <p className="era__legacy"><strong>{t('timeline.legacy')}:</strong> {tr(period.legacy)}</p>}
            <h3>{t('timeline.highlights')}</h3>
            <ul className="check-list">
              {tr(period.highlights).map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className="era__nav">
              <button type="button" className="btn btn--outline btn--sm" disabled={index === 0} onClick={() => go(index - 1)}>
                <ChevronLeft size={18} aria-hidden="true" /> {t('timeline.previous')}
              </button>
              <button type="button" className="btn btn--gold btn--sm" disabled={index === periods.length - 1} onClick={() => go(index + 1)}>
                {t('timeline.next')} <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <>
            <h3 className="subhead">{t('timeline.relatedEvents')}</h3>
            <div className="grid grid--cards">
              {related.map((r) => <HistoricalCard key={r.id} item={r} />)}
            </div>
          </>
        )}
      </section>
    </>
  )
}
