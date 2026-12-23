import { Hourglass } from 'lucide-react'
import useLanguage from '../hooks/useLanguage'

// Two-column shell for Login/Register: brand panel (hidden on small screens) + form card.
export default function AuthLayout({ children }) {
  const { t } = useLanguage()
  return (
    <section className="auth container">
      <aside className="auth__aside" aria-hidden="true">
        <Hourglass strokeWidth={0.8} />
        <h2>{t('brand.tagline')}</h2>
        <p>{t('home.subtitle')}</p>
      </aside>
      {children}
    </section>
  )
}
