import { useEffect, useRef } from 'react'
import { reveal } from '../utils/reveal'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Compass, Users } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import HistoricalCard from '../components/HistoricalCard'
import { journeys, exploreItems } from '../data'
import useLanguage from '../hooks/useLanguage'

function JourneyCard({ journey }) {
  const { t, tr } = useLanguage()
  const name = tr(journey.name)
  return (
    <article className="jcard" ref={reveal} data-reveal>
      <SmartImage imageKey={journey.image} alt={name} className="jcard__image" />
      <div className="jcard__body">
        <p className="jcard__range">{tr(journey.range)}</p>
        <h3>{name}</h3>
        <p className="jcard__intro">{tr(journey.intro)}</p>
        <p className="jcard__count">{t('journey.milestones', { count: journey.milestones.length })}</p>
        <Link className="btn btn--gold btn--sm jcard__link" to={`/journey?c=${journey.id}`} aria-label={t('journey.exploreAria', { name })}>
          <Compass size={18} aria-hidden="true" /> {t('journey.explore')}
        </Link>
      </div>
    </article>
  )
}

function Landing({ missing }) {
  const { t } = useLanguage()
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 ref={reveal} data-reveal>{t('journey.title')}</h1>
          <p ref={reveal} data-reveal data-rd style={{ '--rd': '120ms' }}>{t('journey.subtitle')}</p>
          {missing && <p className="journey-notice" role="status">{t('journey.notFound')}</p>}
        </div>
      </section>
      <section className="container section" aria-labelledby="journey-choose">
        <h2 id="journey-choose" className="sr-only">{t('journey.choose')}</h2>
        <div className="grid grid--journeys">
          {journeys.map((j) => <JourneyCard key={j.id} journey={j} />)}
        </div>
      </section>
    </>
  )
}

function JourneyView({ journey, index, onGo }) {
  const { t, tr } = useLanguage()
  const headingRef = useRef(null)
  const firstRender = useRef(true)
  const total = journey.milestones.length
  const ms = journey.milestones[index]
  const related = journey.related.map((id) => exploreItems.find((i) => i.id === id)).filter(Boolean)
  const others = journeys.filter((j) => j.id !== journey.id)

  // Entering a different journey: start at the top and move focus to its heading.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    window.scrollTo(0, 0)
    headingRef.current?.focus({ preventScroll: true })
  }, [journey.id])

  return (
    <>
      <section className="jhero">
        <SmartImage imageKey={journey.image} alt="" className="jhero__bg" eager />
        <div className="jhero__shade" aria-hidden="true" />
        <div className="container jhero__inner">
          <Link to="/journey" className="jhero__back"><ArrowLeft size={18} aria-hidden="true" /> {t('journey.all')}</Link>
          <p className="era__kicker">{t('journey.period')} · {tr(journey.range)}</p>
          <h1 ref={headingRef} tabIndex={-1}>{tr(journey.name)}</h1>
          <p className="jhero__intro">{tr(journey.intro)}</p>
        </div>
      </section>

      <section className="container section jstage" aria-label={t('journey.eventsLabel')}>
        <div className="jstage__head">
          <p className="jstage__count" role="status">{t('journey.milestone')} {index + 1} {t('journey.of')} {total}</p>
          <div className="jprogress" role="progressbar" aria-label={t('journey.progress')} aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1}>
            <span style={{ '--p': (index + 1) / total }} />
          </div>
        </div>

        <ol className="jrail" aria-label={t('journey.timeline')} style={{ '--n': total, '--p': total > 1 ? index / (total - 1) : 0 }}>
          {journey.milestones.map((m, i) => (
            <li key={i} className={i === index ? 'is-active' : i < index ? 'is-past' : ''}>
              <button type="button" onClick={() => onGo(i)} aria-current={i === index ? 'step' : undefined}>
                <span className="rail__dot" aria-hidden="true" />
                <span className="rail__text">
                  <span className="rail__years">{tr(m.date)}</span>
                  <span className="rail__title">{tr(m.title)}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <article className="jscene" key={`${journey.id}-${index}`} aria-live="polite">
          <span className="jportal" aria-hidden="true" />
          <SmartImage imageKey={ms.image || journey.image} alt={tr(ms.title)} className="jscene__image" eager />
          <div className="jscene__body">
            <p className="jscene__date">{tr(ms.date)}</p>
            <h2>{tr(ms.title)}</h2>
            <p>{tr(ms.text)}</p>
            {ms.people.length > 0 && (
              <div className="jscene__people">
                <h3><Users size={16} aria-hidden="true" /> {t('journey.people')}</h3>
                <ul>{ms.people.map((p, i) => <li key={i}>{tr(p)}</li>)}</ul>
              </div>
            )}
            <div className="jscene__why">
              <h3>{t('journey.significance')}</h3>
              <p>{tr(ms.significance)}</p>
            </div>
            <div className="era__nav">
              <button type="button" className="btn btn--outline btn--sm" disabled={index === 0} onClick={() => onGo(index - 1)}>
                <ChevronLeft size={18} aria-hidden="true" /> {t('journey.previous')}
              </button>
              <button type="button" className="btn btn--gold btn--sm" disabled={index === total - 1} onClick={() => onGo(index + 1)}>
                {t('journey.next')} <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        <div className="jsummary">
          <div className="jsummary__box" ref={reveal} data-reveal>
            <h2>{t('journey.achievements')}</h2>
            <ul className="check-list">{journey.achievements.map((a, i) => <li key={i}>{tr(a)}</li>)}</ul>
          </div>
          <div className="jsummary__box" ref={reveal} data-reveal>
            <h2>{t('journey.overall')}</h2>
            <p>{tr(journey.significance)}</p>
          </div>
        </div>

        {related.length > 0 && (
          <>
            <h2 className="subhead">{t('journey.related')}</h2>
            <div className="grid grid--cards">{related.map((r) => <HistoricalCard key={r.id} item={r} />)}</div>
          </>
        )}

        <h2 className="subhead">{t('journey.others')}</h2>
        <ul className="jothers">
          {others.map((o) => (
            <li key={o.id}><Link to={`/journey?c=${o.id}`}>{tr(o.name)} <ArrowRight size={16} aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default function Journey() {
  const [params, setParams] = useSearchParams()
  const id = params.get('c')
  const journey = journeys.find((j) => j.id === id)
  if (!journey) return <Landing missing={Boolean(id)} />
  const total = journey.milestones.length
  const index = Math.min(total - 1, Math.max(0, (parseInt(params.get('m'), 10) || 1) - 1))
  const go = (i) => setParams({ c: journey.id, m: String(Math.min(total - 1, Math.max(0, i)) + 1) }, { replace: true })
  return <JourneyView journey={journey} index={index} onGo={go} />
}
