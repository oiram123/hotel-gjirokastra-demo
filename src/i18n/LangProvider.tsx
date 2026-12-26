import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { DICTS, I18nContext, LANGS, initialLang, type Lang } from '.'

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = DICTS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* storage unavailable */
    }
    const url = new URL(window.location.href)
    if (lang === 'en') url.searchParams.delete('lang')
    else url.searchParams.set('lang', lang)
    window.history.replaceState(null, '', url)
  }, [lang, t])

  const value = useMemo(
    () => ({
      lang,
      t,
      setLang,
      bookingLang: LANGS.find((l) => l.code === lang)?.booking ?? 'en-gb',
    }),
    [lang, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
