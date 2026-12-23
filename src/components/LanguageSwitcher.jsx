import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown, Languages } from 'lucide-react'
import { LANGUAGES } from '../context/languageStore'
import useLanguage from '../hooks/useLanguage'

// variant="dropdown": compact popover for the desktop navbar.
// variant="segmented": all four languages in a row, for the mobile menu.
export default function LanguageSwitcher({ variant = 'segmented', className = '' }) {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const menuId = useId()
  const current = LANGUAGES.find((l) => l.code === lang)

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (e) => root.current && !root.current.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        root.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (variant === 'dropdown') {
    return (
      <div className={`lang-menu ${className}`} ref={root}>
        <button
          type="button"
          className="lang-menu__button"
          aria-haspopup="true"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${t('nav.language')}: ${current.label}`}
          onClick={() => setOpen((v) => !v)}
        >
          <Languages size={16} aria-hidden="true" />
          <span>{current.short}</span>
          <ChevronDown size={14} aria-hidden="true" className="chev" />
        </button>
        {open && (
          <ul className="lang-menu__list" id={menuId}>
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  lang={l.code}
                  aria-pressed={lang === l.code}
                  className={lang === l.code ? 'is-active' : ''}
                  onClick={() => { setLang(l.code); setOpen(false) }}
                >
                  <span>{l.label}</span>
                  <small>{l.short}</small>
                  {lang === l.code && <Check size={16} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t('nav.language')}>
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          className={lang === l.code ? 'is-active' : ''}
          aria-pressed={lang === l.code}
          lang={l.code}
          title={l.label}
          aria-label={l.label}
          onClick={() => setLang(l.code)}
        >
          <b>{l.short}</b>
          <small>{l.label}</small>
        </button>
      ))}
    </div>
  )
}
