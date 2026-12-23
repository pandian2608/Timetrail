import { Link } from 'react-router-dom'
import { Hourglass } from 'lucide-react'
import useLanguage from '../hooks/useLanguage'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <section className="container section not-found">
      <Hourglass size={56} aria-hidden="true" />
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.text')}</p>
      <Link to="/" className="btn btn--gold">{t('notFound.button')}</Link>
    </section>
  )
}
