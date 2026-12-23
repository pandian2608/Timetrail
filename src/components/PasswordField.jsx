import { useId, useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import useLanguage from '../hooks/useLanguage'

export default function PasswordField({ label, value, onChange, error, autoComplete, placeholder }) {
  const { t } = useLanguage()
  const id = useId()
  const [show, setShow] = useState(false)
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`field__control ${error ? 'has-error' : ''}`}>
        <Lock size={18} aria-hidden="true" />
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-err` : undefined}
        />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? t('auth.hidePassword') : t('auth.showPassword')}>
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <p className="field__error" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  )
}
