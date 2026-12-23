import useLanguage from '../hooks/useLanguage'

// One-line attribution used in the detail dialog: author · licence (linked when a licence URL exists) · source.
export default function ImageCredit({ credit }) {
  const { t } = useLanguage()
  if (!credit) return null
  return (
    <p className="modal__credit">
      {t('modal.credit')}: {credit.author} ·{' '}
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a>
      ) : (
        credit.license
      )}{' '}
      · <a href={credit.source} target="_blank" rel="noopener noreferrer">{t('modal.source')}</a>
    </p>
  )
}
