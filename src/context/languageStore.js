import { createContext } from 'react'
import en from '../locales/en.json'
import ta from '../locales/ta.json'
import de from '../locales/de.json'
import hi from '../locales/hi.json'

export const dictionaries = { en, ta, de, hi }
export const STORAGE_KEY = 'timetrail-lang'

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ta', label: 'தமிழ்', short: 'TA' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'hi', label: 'हिन्दी', short: 'HI' },
]

export const LanguageContext = createContext(null)
