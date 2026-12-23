import { useCallback, useEffect, useMemo, useState } from 'react'
import en from '../locales/en.json'
import { LanguageContext, STORAGE_KEY, dictionaries } from './languageStore'

const readStored = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored && Object.hasOwn(dictionaries, stored) ? stored : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStored)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  const setLang = useCallback((code) => {
    if (Object.hasOwn(dictionaries, code)) setLangState(code)
  }, [])

  const value = useMemo(() => {
    const dict = dictionaries[lang]
    const lookup = (source, path) =>
      path.split('.').reduce((node, key) => (node == null ? undefined : node[key]), source)

    // t('nav.home') -> string/array from the active locale (falls back to English).
    const t = (path, vars) => {
      let result = lookup(dict, path)
      if (result === undefined) result = lookup(en, path)
      if (typeof result === 'string' && vars) {
        return result.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`))
      }
      return result === undefined ? path : result
    }
    // tr({ en, ta, de, hi }) -> value of a localized field in a data file.
    const tr = (field) => (field && typeof field === 'object' ? field[lang] ?? field.en : field)

    return { lang, setLang, t, tr }
  }, [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
