import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import al from 'flag-icons/flags/4x3/al.svg'
import de from 'flag-icons/flags/4x3/de.svg'
import es from 'flag-icons/flags/4x3/es.svg'
import fr from 'flag-icons/flags/4x3/fr.svg'
import gb from 'flag-icons/flags/4x3/gb.svg'
import gr from 'flag-icons/flags/4x3/gr.svg'
import it from 'flag-icons/flags/4x3/it.svg'
import { LANGS, useI18n, type Lang } from './i18n'

const FLAGS: Record<Lang, string> = { en: gb, sq: al, el: gr, de, fr, it, es }

function Flag({ lang }: { lang: Lang }) {
  return <img className="flag" src={FLAGS[lang]} alt="" width={20} height={15} />
}

function Chevron() {
  return (
    <svg className="langmenu__chev" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Check() {
  return (
    <svg className="langmenu__check" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="m3 8.5 3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Compact language dropdown with flags (desktop nav). */
export function LangMenu() {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const id = useId()

  const current = LANGS.findIndex((l) => l.code === lang)

  const openMenu = () => {
    setActive(current)
    setOpen(true)
  }

  // close on outside click / focus leaving
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    list.current?.focus({ preventScroll: true })
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const focusButton = () =>
    root.current?.querySelector<HTMLButtonElement>('.langmenu__btn')?.focus()

  const choose = (code: Lang) => {
    setLang(code)
    setOpen(false)
    focusButton()
  }

  const onListKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => (a + 1) % LANGS.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => (a - 1 + LANGS.length) % LANGS.length)
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActive(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActive(LANGS.length - 1)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      choose(LANGS[active].code)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      focusButton()
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className={`langmenu ${open ? 'langmenu--open' : ''}`} ref={root}>
      <button
        type="button"
        className="langmenu__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-label={`${t.nav.language}: ${LANGS[current].label}`}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            openMenu()
          }
        }}
      >
        <Flag lang={lang} />
        <span className="langmenu__code">{lang.toUpperCase()}</span>
        <Chevron />
      </button>

      {open && (
        <ul
          id={`${id}-list`}
          ref={list}
          className="langmenu__list"
          role="listbox"
          tabIndex={-1}
          aria-label={t.nav.language}
          aria-activedescendant={`${id}-${LANGS[active].code}`}
          onKeyDown={onListKey}
        >
          <li className="langmenu__title" role="presentation">
            {t.nav.language}
          </li>
          {LANGS.map((l, i) => (
            <li
              key={l.code}
              id={`${id}-${l.code}`}
              role="option"
              aria-selected={l.code === lang}
              lang={l.code}
              className={`langmenu__item ${i === active ? 'is-active' : ''} ${l.code === lang ? 'is-current' : ''}`}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(l.code)}
            >
              <Flag lang={l.code} />
              <span className="langmenu__name">{l.label}</span>
              <span className="langmenu__short">{l.code.toUpperCase()}</span>
              {l.code === lang && <Check />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Flag grid for the full-screen mobile menu. */
export function LangGrid({ onPick }: { onPick?: () => void }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="langgrid" role="group" aria-label={t.nav.language}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          className={`langgrid__item ${l.code === lang ? 'is-current' : ''}`}
          aria-pressed={l.code === lang}
          onClick={() => {
            setLang(l.code)
            onPick?.()
          }}
        >
          <Flag lang={l.code} />
          <span>{l.label}</span>
        </button>
      ))}
    </div>
  )
}
