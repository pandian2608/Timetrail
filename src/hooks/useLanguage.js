import { useContext } from 'react'
import { LanguageContext } from '../context/languageStore'

export default function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
