import { memo, useState } from 'react'
import { reveal } from '../utils/reveal'
import { ArrowUpRight } from 'lucide-react'
import SmartImage from './SmartImage'
import HistoryModal from './HistoryModal'
import useLanguage from '../hooks/useLanguage'

function HistoricalCard({ item }) {
  const { t, tr } = useLanguage()
  const [open, setOpen] = useState(false)
  const title = tr(item.title)

  return (
    <article className="h-card" ref={reveal} data-reveal>
      <SmartImage imageKey={item.image} alt={title} className="h-card__image" />
      <div className="h-card__body">
        <div className="h-card__meta">
          <span className="h-card__dates">{tr(item.dates)}</span>
          {item.category && (
            <span className="h-card__tag">{t(`explore.categories.${item.category}`)}</span>
          )}
        </div>
        <h3>{title}</h3>
        {item.role && <p className="h-card__role">{tr(item.role)}</p>}
        <p className="h-card__summary">{tr(item.summary)}</p>
        {item.details && (
          <button
            type="button"
            className="link-button"
            aria-haspopup="dialog"
            aria-label={`${t('common.readMore')}: ${title}`}
            onClick={() => setOpen(true)}
          >
            {t('common.readMore')}
            <ArrowUpRight size={16} aria-hidden="true" className="chev" />
          </button>
        )}
      </div>
      {open && <HistoryModal item={item} onClose={() => setOpen(false)} />}
    </article>
  )
}

export default memo(HistoricalCard)
