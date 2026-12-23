import { memo } from 'react'
import { reveal } from '../utils/reveal'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SmartImage from './SmartImage'
import useLanguage from '../hooks/useLanguage'

// Compact period card used on the Home page.
function TimelineSection({ period }) {
  const { tr } = useLanguage()
  return (
    <Link to={`/timeline?era=${period.id}`} className="period-card" ref={reveal} data-reveal>
      <SmartImage imageKey={period.image} alt={tr(period.title)} className="period-card__image" />
      <div className="period-card__body">
        <span className="period-card__num">{String(period.order).padStart(2, '0')}</span>
        <h3>{tr(period.title)}</h3>
        <p className="period-card__years">{tr(period.years)}</p>
        <ArrowRight size={18} aria-hidden="true" className="period-card__arrow" />
      </div>
    </Link>
  )
}

export default memo(TimelineSection)
