import { createContext, useContext } from 'react'
import { de } from './de'
import { el } from './el'
import { en, type Dict } from './en'
import { es } from './es'
import { fr } from './fr'
import { it } from './it'
import { sq } from './sq'

export type { Dict }

export const LANGS = [
  { code: 'en', label: 'English', booking: 'en-gb' },
  { code: 'sq', label: 'Shqip', booking: 'en-gb' },
  { code: 'el', label: 'Ελληνικά', booking: 'el' },
  { code: 'de', label: 'Deutsch', booking: 'de' },
  { code: 'fr', label: 'Français', booking: 'fr' },
  { code: 'it', label: 'Italiano', booking: 'it' },
  { code: 'es', label: 'Español', booking: 'es' },
] as const

export type Lang = (typeof LANGS)[number]['code']

export const DICTS: Record<Lang, Dict> = { en, sq, el, de, fr, it, es }

export function isLang(v: unknown): v is Lang {
  return typeof v === 'string' && v in DICTS
}

/** URL ?lang= wins, then the saved choice, then the browser language, then English. */
export function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  try {
    const saved = localStorage.getItem('lang')
    if (isLang(saved)) return saved
  } catch {
    /* storage unavailable */
  }
  for (const l of navigator.languages ?? [navigator.language]) {
    const short = l.slice(0, 2).toLowerCase()
    if (isLang(short)) return short
  }
  return 'en'
}

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void; bookingLang: string }

export const I18nContext = createContext<Ctx>({
  lang: 'en',
  t: en,
  setLang: () => {},
  bookingLang: 'en-gb',
})

export const useI18n = () => useContext(I18nContext)
