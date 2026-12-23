import { BookOpenCheck, Compass, Eye, Globe2, Landmark, Lightbulb, Target, Users } from 'lucide-react'
import { reveal } from '../utils/reveal'
import SmartImage from '../components/SmartImage'
import { allCredits, getImage } from '../assets/images'
import useLanguage from '../hooks/useLanguage'

export default function About() {
  const { t } = useLanguage()
  const discover = t('about.discover')
  const discoverIcons = [Compass, Users, Landmark, Lightbulb]
  const creditList = [...new Map(Object.entries(allCredits).map(([key, c]) => [c.file, { key, c }])).values()]
  // Credits are open on wide screens and tucked into a disclosure on phones, where 30+ cards make a very long page.
  const creditsOpen = typeof window !== 'undefined' && window.matchMedia('(min-width: 861px)').matches
  const blocks = [
    { icon: Compass, key: 'what', image: 'civ-egypt' },
    { icon: Target, key: 'mission', image: 'period-classical' },
    { icon: BookOpenCheck, key: 'why', image: 'period-renaissance' },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 ref={reveal} data-reveal>{t('about.title')}</h1>
          <p ref={reveal} data-reveal data-rd style={{ '--rd': '120ms' }}>{t('about.subtitle')}</p>
        </div>
      </section>

      <section className="container section about-blocks">
        {blocks.map(({ icon: Icon, key, image }, i) => (
          <article className={`about-block ${i % 2 ? 'is-reverse' : ''}`} key={key} ref={reveal} data-reveal>
            <SmartImage imageKey={image} alt={t(`about.${key}Title`)} className="about-block__image" />
            <div className="about-block__text">
              <div className="about-block__top">
                <span className="about-block__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="icon-badge"><Icon size={22} aria-hidden="true" /></span>
              </div>
              <h2>{t(`about.${key}Title`)}</h2>
              <p>{t(`about.${key}Text`)}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="container">
        <blockquote className="about-quote" ref={reveal} data-reveal>
          {t('brand.tagline')}
        </blockquote>
      </section>

      <section className="container section">
        <div className="panel" ref={reveal} data-reveal>
          <h2><Globe2 size={24} aria-hidden="true" /> {t('about.discoverTitle')}</h2>
          <div className="discover-grid">
            {discover.map((d, i) => {
              const DIcon = discoverIcons[i % discoverIcons.length]
              return (
                <div className="discover-card" key={d} ref={reveal} data-reveal>
                  <span className="icon-badge"><DIcon size={22} aria-hidden="true" /></span>
                  <p>{d}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="panel credits">
          <h2>{t('about.creditsTitle')}</h2>
          <p>{t('about.creditsNote')}</p>
          <details className="credits__details" open={creditsOpen}>
          <summary>{t('about.creditsShow', { count: creditList.length })}</summary>
          <ul className="credit-grid">
            {creditList.map(({ key, c }) => (
              <li className="credit-card" key={c.file}>
                {getImage(key).src && <img src={getImage(key).src} alt="" width="72" height="72" loading="lazy" decoding="async" />}
                <div>
                  <a className="credit-card__title" href={c.source} target="_blank" rel="noopener noreferrer">{c.file.replace(/\.[a-z]+$/i, '')}</a>
                  <dl>
                    <dt>{t('about.creditAuthor')}</dt><dd>{c.author}</dd>
                    <dt>{t('about.creditLicence')}</dt>
                    <dd>{c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a> : c.license}</dd>
                    <dt>{t('about.creditSource')}</dt>
                    <dd><a href={c.source} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></dd>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
          </details>
        </div>
      </section>

      <section className="container section">
        <div className="cta-band">
          <Eye size={28} aria-hidden="true" />
          <h2>{t('about.visionTitle')}</h2>
          <p>{t('about.visionText')}</p>
          <p className="note">{t('about.note')}</p>
        </div>
      </section>
    </>
  )
}
