import { useId } from 'react'

export default function TextField({ label, icon: Icon, error, ...inputProps }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`field__control ${error ? 'has-error' : ''}`}>
        {Icon && <Icon size={18} aria-hidden="true" />}
        <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-err` : undefined} {...inputProps} />
      </div>
      {error && <p className="field__error" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  )
}
