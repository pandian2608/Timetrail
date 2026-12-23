import { Link } from 'react-router-dom'
import { reveal } from '../utils/reveal'
import { ArrowRight, Clock, Compass, Lightbulb } from 'lucide-react'
import HeroScene from '../components/HeroScene'
import SmartImage from '../components/SmartImage'
import { getImage, heroSources } from '../assets/images'
import SectionHeader from '../components/SectionHeader'
import TimelineSection from '../components/TimelineSection'
import HistoricalCard from '../components/HistoricalCard'
import { civilizations, events, periods, personalities } from '../data'
import useLanguage from '../hooks/useLanguage'

export default function Home() {
  const { t } = useLanguage()
  const facts = t('home.facts')
  const factImages = ['civ-indus', 'civ-mesopotamia', 'event-brihadeeswarar', 'period-classical']
  const heroSrc = getImage('hero').src
  const stats = [
    ['periods', periods.length],
    ['events', events.length],
    ['people', personalities.length],
    ['civs', civilizations.length],
  ]

  return (
    <>
      <section className="hero">
        <HeroScene bare={Boolean(heroSrc)} />
        {heroSrc && <img className="hero__photo" src={heroSources.src} srcSet={heroSources.srcSet} sizes="100vw" alt="" width="1600" height="900" fetchPriority="high" decoding="async" />}
        <div className="hero__shade" />
        <div className="container hero__content">
          <p className="eyebrow" ref={reveal} data-reveal data-rd style={{ '--rd': '120ms' }}><Clock size={16} aria-hidden="true" /> {t('home.eyebrow')}</p>
          <h1 ref={reveal} data-reveal data-rd style={{ '--rd': '220ms' }}>{t('home.title')}</h1>
          <p className="hero__lead" ref={reveal} data-reveal data-rd style={{ '--rd': '340ms' }}>{t('home.subtitle')}</p>
          <div className="hero__cta" ref={reveal} data-reveal data-rd style={{ '--rd': '460ms' }}>
            <Link to="/explore" className="btn btn--gold">
              <Compass size={18} aria-hidden="true" /> {t('home.ctaExplore')}
            </Link>
            <Link to="/timeline" className="btn btn--outline">
              {t('home.ctaTimeline')} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <dl className="hero__stats" ref={reveal} data-reveal data-rd style={{ '--rd': '600ms' }}>
            {stats.map(([key, n]) => (
              <div key={key}>
                <dt>{t(`home.stats.${key}`)}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section container">
        <SectionHeader title={t('home.periodsTitle')} subtitle={t('home.periodsSub')} />
        <div className="grid grid--periods rail-mobile">
          {periods.map((p) => <TimelineSection key={p.id} period={p} />)}
        </div>
      </section>

      <section className="section container">
        <SectionHeader
          title={t('home.peopleTitle')}
          subtitle={t('home.peopleSub')}
          action={<Link className="link-arrow" to="/explore">{t('common.viewAll')} <ArrowRight size={16} aria-hidden="true" /></Link>}
        />
        <div className="grid grid--cards rail-mobile">
          {personalities.slice(0, 4).map((p) => <HistoricalCard key={p.id} item={p} />)}
        </div>
      </section>

      <section className="section container">
        <SectionHeader title={t('home.eventsTitle')} subtitle={t('home.eventsSub')} />
        <div className="grid grid--cards grid--list">
          {events.filter((e) => ['brihadeeswarar', 'printing', 'french-revolution', 'moon'].includes(e.id)).map((e) => (
            <HistoricalCard key={e.id} item={e} />
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHeader title={t('home.civsTitle')} subtitle={t('home.civsSub')} />
        <div className="grid grid--cards rail-mobile">
          {civilizations.slice(0, 4).map((c) => <HistoricalCard key={c.id} item={c} />)}
        </div>
      </section>

      <section className="section container">
        <SectionHeader title={t('home.factsTitle')} />
        <div className="grid grid--facts">
          {facts.map((f, i) => (
            <article className="fact" key={f.title} ref={reveal} data-reveal>
              <SmartImage imageKey={factImages[i]} alt={f.title} className="fact__image" />
              <Lightbulb size={22} aria-hidden="true" />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="cta-band" ref={reveal} data-reveal="img">
          <h2>{t('home.ctaTitle')}</h2>
          <p>{t('home.ctaText')}</p>
          <Link to="/explore" className="btn btn--gold">{t('home.ctaButton')} <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
