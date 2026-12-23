import { reveal } from '../utils/reveal'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, User } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import TextField from '../components/TextField'
import PasswordField from '../components/PasswordField'
import useLanguage from '../hooks/useLanguage'
import { isEmail } from '../utils/validation'

export default function Register() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'nameRequired'
    if (!form.email.trim()) next.email = 'emailRequired'
    else if (!isEmail(form.email)) next.email = 'emailInvalid'
    if (!form.password) next.password = 'passwordRequired'
    else if (form.password.length < 8) next.password = 'passwordShort'
    else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) next.password = 'passwordWeak'
    if (!form.confirm) next.confirm = 'confirmRequired'
    else if (form.confirm !== form.password) next.confirm = 'confirmMismatch'
    setErrors(next)
    setDone(Object.keys(next).length === 0)
  }
  const err = (k) => (errors[k] ? t(`auth.errors.${errors[k]}`) : '')

  return (
    <AuthLayout>
      <form className="auth__card" onSubmit={submit} noValidate ref={reveal} data-reveal>
        <h1>{t('auth.registerTitle')}</h1>
        <p className="auth__sub">{t('auth.registerSub')}</p>
        <TextField label={t('auth.fullName')} icon={User} placeholder={t('auth.placeholders.name')} autoComplete="name" value={form.name} onChange={set('name')} error={err('name')} />
        <TextField label={t('auth.email')} icon={Mail} type="email" placeholder={t('auth.placeholders.email')} autoComplete="email" value={form.email} onChange={set('email')} error={err('email')} />
        <PasswordField label={t('auth.password')} placeholder={t('auth.placeholders.password')} autoComplete="new-password" value={form.password} onChange={set('password')} error={err('password')} />
        <PasswordField label={t('auth.confirmPassword')} placeholder={t('auth.placeholders.confirm')} autoComplete="new-password" value={form.confirm} onChange={set('confirm')} error={err('confirm')} />
        <button type="submit" className="btn btn--gold btn--block">{t('auth.registerButton')}</button>
        {done && <p className="form-status" role="status">{t('auth.registerSuccess')}</p>}
        <p className="auth__alt">{t('auth.haveAccount')} <Link to="/login">{t('auth.loginLink')}</Link></p>
      </form>
    </AuthLayout>
  )
}
