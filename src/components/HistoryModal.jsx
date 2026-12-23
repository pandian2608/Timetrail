import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import SmartImage from './SmartImage'
import useLanguage from '../hooks/useLanguage'
import { periods } from '../data'
import { photoCredit } from '../assets/images'
import ImageCredit from './ImageCredit'

// Accessible detail view built on the native <dialog>: focus trap, Esc to close, inert background.
export default function HistoryModal({ item, onClose }) {
  const { t, tr } = useLanguage()
  const ref = useRef(null)
  const closeRef = useRef(null)
  const credit = photoCredit(item.image)
  const period = periods.find((p) => p.id === item.period)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    closeRef.current?.focus()
    document.body.classList.add('modal-open')
    return () => {
      document.body.classList.remove('modal-open')
    }
  }, [])

  // Keep Tab / Shift+Tab cycling inside the dialog instead of leaving to browser chrome.
  const trapFocus = (e) => {
    if (e.key !== 'Tab') return
    const items = ref.current.querySelectorAll('a[href], button:not([disabled])')
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={`modal-title-${item.id}`}
      onClose={onClose}
      onKeyDown={trapFocus}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="modal__panel">
        <button ref={closeRef} type="button" className="modal__close" aria-label={t('modal.close')} onClick={() => ref.current.close()}>
          <X size={22} aria-hidden="true" />
        </button>
        <SmartImage imageKey={item.image} alt={tr(item.title)} className="modal__image" eager />
        <div className="modal__body">
          <div className="h-card__meta">
            <span className="h-card__dates">{tr(item.dates)}</span>
            {item.category && <span className="h-card__tag">{t(`explore.categories.${item.category}`)}</span>}
          </div>
          <h2 id={`modal-title-${item.id}`}>{tr(item.title)}</h2>
          {item.role && <p className="h-card__role">{tr(item.role)}</p>}
          <p className="modal__lead">{tr(item.summary)}</p>
          {item.details && (
            <>
              <h3>{t('modal.detail')}</h3>
              <p>{tr(item.details)}</p>
            </>
          )}
          {item.legacy && (
            <>
              <h3>{t('modal.legacy')}</h3>
              <p>{tr(item.legacy)}</p>
            </>
          )}
          {period && (
            <p className="modal__period">
              <strong>{t('modal.period')}:</strong> {tr(period.title)} · {tr(period.years)}
            </p>
          )}
          <ImageCredit credit={credit} />
        </div>
      </div>
    </dialog>,
    document.body,
  )
}
