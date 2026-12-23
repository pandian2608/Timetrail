import { reveal } from '../utils/reveal'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import TextField from '../components/TextField'
import PasswordField from '../components/PasswordField'
import useLanguage from '../hooks/useLanguage'
import { isEmail } from '../utils/validation'

export default function Login() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.email.trim()) next.email = 'emailRequired'
    else if (!isEmail(form.email)) next.email = 'emailInvalid'
    if (!form.password) next.password = 'passwordRequired'
    else if (form.password.length < 8) next.password = 'passwordShort'
    setErrors(next)
    setDone(Object.keys(next).length === 0)
  }
  const err = (k) => (errors[k] ? t(`auth.errors.${errors[k]}`) : '')

  return (
    <AuthLayout>
      <form className="auth__card" onSubmit={submit} noValidate ref={reveal} data-reveal>
        <h1>{t('auth.loginTitle')}</h1>
        <p className="auth__sub">{t('auth.loginSub')}</p>
        <TextField label={t('auth.email')} icon={Mail} type="email" placeholder={t('auth.placeholders.email')} autoComplete="email" value={form.email} onChange={set('email')} error={err('email')} />
        <PasswordField label={t('auth.password')} placeholder={t('auth.placeholders.password')} autoComplete="current-password" value={form.password} onChange={set('password')} error={err('password')} />
        <label className="check">
          <input type="checkbox" checked={form.remember} onChange={set('remember')} /> {t('auth.remember')}
        </label>
        <button type="submit" className="btn btn--gold btn--block">{t('auth.loginButton')}</button>
        {done && <p className="form-status" role="status">{t('auth.loginSuccess')}</p>}
        <p className="auth__alt">{t('auth.noAccount')} <Link to="/register">{t('auth.registerLink')}</Link></p>
      </form>
    </AuthLayout>
  )
}
