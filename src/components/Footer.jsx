import { Link } from 'react-router-dom'
import { Hourglass } from 'lucide-react'
import useLanguage from '../hooks/useLanguage'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link to="/" className="brand">
            <span className="brand__mark"><Hourglass size={20} aria-hidden="true" /></span>
            <span className="brand__name">Time<b>Trail</b></span>
          </Link>
          <p className="footer__tag">{t('brand.tagline')}</p>
          <p className="footer__muted">{t('footer.text')}</p>
        </div>
        <nav aria-label={t('footer.explore')}>
          <h2>{t('footer.explore')}</h2>
          <ul>
            <li><Link to="/">{t('nav.home')}</Link></li>
            <li><Link to="/about">{t('nav.about')}</Link></li>
            <li><Link to="/timeline">{t('nav.timeline')}</Link></li>
            <li><Link to="/explore">{t('nav.explore')}</Link></li>
            <li><Link to="/journey">{t('nav.journey')}</Link></li>
            <li><Link to="/world-map">{t('nav.worldMap')}</Link></li>
          </ul>
        </nav>
        <nav aria-label={t('footer.account')}>
          <h2>{t('footer.account')}</h2>
          <ul>
            <li><Link to="/login">{t('nav.login')}</Link></li>
            <li><Link to="/register">{t('nav.register')}</Link></li>
          </ul>
        </nav>
      </div>
      <div className="container footer__bottom">
        © {YEAR} {t('footer.rights')}
      </div>
    </footer>
  )
}
