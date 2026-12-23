import { useEffect, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Hourglass, Menu, X } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'
import useLanguage from '../hooks/useLanguage'

const links = [
  { to: '/', key: 'home', end: true },
  { to: '/about', key: 'about' },
  { to: '/timeline', key: 'timeline' },
  { to: '/explore', key: 'explore' },
  { to: '/journey', key: 'journey' },
  { to: '/world-map', key: 'worldMap' },
]
// Keep in sync with the media query in components.css (.navbar breakpoint).
const DESKTOP = '(min-width: 1100px)'

export default function Navbar() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  // Lock page scroll while the mobile menu is open; close when resizing to desktop.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP)
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const close = (returnFocus = false) => {
    setOpen(false)
    if (returnFocus) toggleRef.current?.focus()
  }

  // While the mobile menu is open: Escape closes it, the page behind it is inert (keyboard cannot
  // wander into hidden content), and focus moves to the first menu link.
  useEffect(() => {
    if (!open) return undefined
    const behind = document.querySelectorAll('#main, .footer')
    behind.forEach((el) => el.setAttribute('inert', ''))
    menuRef.current?.querySelector('a')?.focus()
    const onKey = (e) => e.key === 'Escape' && close(true)
    window.addEventListener('keydown', onKey)
    return () => {
      behind.forEach((el) => el.removeAttribute('inert'))
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand" aria-label={t('brand.name')} onClick={() => setOpen(false)}>
          <span className="brand__mark"><Hourglass size={20} aria-hidden="true" /></span>
          <span className="brand__name">Time<b>Trail</b></span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={t('nav.menu')}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>

        {open && <div className="navbar__backdrop" aria-hidden="true" onClick={() => close(true)} />}

        <nav
          id="site-menu"
          ref={menuRef}
          className={`navbar__menu ${open ? 'is-open' : ''}`}
          aria-label={t('nav.main')}
          onClick={(e) => e.target.closest('a') && setOpen(false)}
        >
          <ul className="navbar__links">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end}>{t(`nav.${l.key}`)}</NavLink>
              </li>
            ))}
          </ul>
          <div className="navbar__actions">
            <LanguageSwitcher variant="dropdown" className="only-desktop" />
            <LanguageSwitcher variant="segmented" className="only-mobile" />
            <div className="navbar__auth">
              <NavLink to="/login" className="btn btn--ghost btn--sm">{t('nav.login')}</NavLink>
              <NavLink to="/register" className="btn btn--gold btn--sm">{t('nav.register')}</NavLink>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
