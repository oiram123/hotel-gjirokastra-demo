import { useEffect, useMemo, useRef, useState } from 'react'
import {
  BOOKING_URL,
  MAPS_URL,
  TRIPADVISOR_URL,
  amenityIcons,
  gallery,
  places,
  reviews,
  rooms,
} from './data'
import { useI18n } from './i18n'
import { LangGrid, LangMenu } from './LangMenu'
import { Icon, KilimBand, Rosette } from './Icons'
import { Rich } from './Rich'

/** Adds `.in` to `.reveal` elements as they scroll into view. */
function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.in)')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function useScrolled(offset = 40) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > offset)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [offset])
  return scrolled
}

function useNavItems() {
  const { t } = useI18n()
  return [
    { href: '#stay', label: t.nav.house },
    { href: '#rooms', label: t.nav.rooms },
    { href: '#old-town', label: t.nav.oldTown },
    { href: '#table', label: t.nav.dining },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#visit', label: t.nav.contact },
  ]
}

/** Booking.com link in the visitor's language. */
function useBookingUrl() {
  const { bookingLang } = useI18n()
  return (params: Record<string, string | number> = {}) => {
    const q = new URLSearchParams({ lang: bookingLang })
    Object.entries(params).forEach(([k, v]) => q.set(k, String(v)))
    return `${BOOKING_URL}?${q}`
  }
}

function Nav() {
  const { t } = useI18n()
  const nav = useNavItems()
  const booking = useBookingUrl()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        <span className="brand__mark">
          <Rosette />
        </span>
        <span className="brand__text">
          <strong>Hotel Gjirokastra</strong>
          <small>Gjirokastër · Albania</small>
        </span>
      </a>
      <nav className="nav__links" aria-label="Main">
        {nav.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <div className="nav__mobile-lang">
          <LangGrid />
        </div>
      </nav>
      <div className="nav__actions">
        <LangMenu />
        <a className="btn btn--gold btn--sm" href={booking()} target="_blank" rel="noreferrer">
          {t.nav.book}
        </a>
        <button className="nav__burger" aria-label={t.nav.menu} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

function isoDate(d: Date) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
  return z.toISOString().slice(0, 10)
}

function BookingBar() {
  const { t } = useI18n()
  const booking = useBookingUrl()
  const today = useMemo(() => new Date(), [])
  const [checkin, setCheckin] = useState(isoDate(new Date(today.getTime() + 86400000 * 14)))
  const [checkout, setCheckout] = useState(isoDate(new Date(today.getTime() + 86400000 * 16)))
  const [adults, setAdults] = useState(2)
  const nights = Math.max(
    0,
    Math.round((new Date(checkout).getTime() - new Date(checkin).getTime()) / 86400000),
  )
  const url = booking({ checkin, checkout, group_adults: adults, no_rooms: 1 })
  return (
    <form
      className="booking"
      onSubmit={(e) => {
        e.preventDefault()
        window.open(url, '_blank', 'noopener')
      }}
    >
      <label>
        <span>{t.booking.checkin}</span>
        <input
          type="date"
          value={checkin}
          min={isoDate(today)}
          onChange={(e) => {
            setCheckin(e.target.value)
            if (e.target.value >= checkout) {
              setCheckout(isoDate(new Date(new Date(e.target.value).getTime() + 86400000)))
            }
          }}
        />
      </label>
      <label>
        <span>{t.booking.checkout}</span>
        <input
          type="date"
          value={checkout}
          min={checkin}
          onChange={(e) => setCheckout(e.target.value)}
        />
      </label>
      <label>
        <span>{t.booking.guests}</span>
        <select value={adults} onChange={(e) => setAdults(Number(e.target.value))}>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? t.booking.adult : t.booking.adults}
            </option>
          ))}
        </select>
      </label>
      <button className="btn btn--gold" type="submit">
        {t.booking.submit}
        <small>
          {nights} {nights === 1 ? t.booking.night : t.booking.nights}
        </small>
      </button>
    </form>
  )
}

function Hero() {
  const { t } = useI18n()
  return (
    <section className="hero" id="top">
      <div className="hero__bg" style={{ backgroundImage: 'url(/img/hero-dusk.jpg)' }} />
      <small className="hero__credit">
        {t.hero.photo}: Wolfgang Sauber, CC BY-SA 4.0, via Wikimedia Commons
      </small>
      <div className="hero__shade" />
      <div className="hero__content">
        <p className="eyebrow eyebrow--light reveal">{t.hero.eyebrow}</p>
        <h1 className="reveal">
          {t.hero.title1}
          <br />
          <em>{t.hero.title2}</em>
        </h1>
        <p className="hero__lead reveal">{t.hero.lead}</p>
        <div className="hero__cta reveal">
          <a className="btn btn--gold" href="#rooms">
            {t.hero.ctaRooms} <Icon name="arrow" />
          </a>
          <a className="btn btn--ghost" href="#old-town">
            {t.hero.ctaTown}
          </a>
        </div>
      </div>
      <div className="hero__booking reveal">
        <BookingBar />
      </div>
    </section>
  )
}

function Intro() {
  const { t } = useI18n()
  return (
    <section className="intro section" id="stay">
      <div className="container intro__grid">
        <div className="intro__copy">
          <p className="eyebrow reveal">{t.intro.eyebrow}</p>
          <h2 className="reveal">
            {t.intro.title1}
            <br /> {t.intro.title2}
          </h2>
          <p className="reveal">
            <Rich text={t.intro.p1} />
          </p>
          <p className="reveal">
            <Rich text={t.intro.p2} />
          </p>
          <dl className="stats reveal">
            <div>
              <dt>50 m</dt>
              <dd>{t.intro.statCastle}</dd>
            </div>
            <div>
              <dt>300 m</dt>
              <dd>{t.intro.statBazaar}</dd>
            </div>
            <div>
              <dt>200+</dt>
              <dd>{t.intro.statHouses}</dd>
            </div>
          </dl>
        </div>
        <div className="intro__collage">
          <figure className="collage__a reveal">
            <img src="/img/facade.jpg" alt={t.intro.altFacade} />
          </figure>
          <figure className="collage__b reveal">
            <img src="/img/ceiling.jpg" alt={t.intro.altCeiling} />
          </figure>
          <figure className="collage__c reveal">
            <img src="/img/door.jpg" alt={t.intro.altDoor} />
          </figure>
          <Rosette className="collage__rosette" />
        </div>
      </div>
    </section>
  )
}

function Amenities() {
  const { t } = useI18n()
  return (
    <section className="amenities">
      <div className="container">
        <ul className="amenities__list">
          {t.amenities.map((a, i) => (
            <li key={i} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="amenities__icon">
                <Icon name={amenityIcons[i]} />
              </span>
              <div>
                <strong>{a.title}</strong>
                <span>{a.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Rooms() {
  const { t, lang } = useI18n()
  const booking = useBookingUrl()
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('.room')
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 360) + 24), behavior: 'smooth' })
  }
  return (
    <section className="rooms section section--stone" id="rooms">
      <div className="container rooms__head">
        <div>
          <p className="eyebrow eyebrow--light reveal">{t.rooms.eyebrow}</p>
          <h2 className="reveal">{t.rooms.title}</h2>
          <p className="reveal muted-light">{t.rooms.lead}</p>
        </div>
        <div className="rooms__arrows reveal">
          <button aria-label={t.rooms.prev} onClick={() => scroll(-1)}>
            <Icon name="left" />
          </button>
          <button aria-label={t.rooms.next} onClick={() => scroll(1)}>
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div className="rooms__track" ref={track}>
        {rooms.map((r, i) => {
          const tr = t.rooms.items[i]
          return (
            <article className="room reveal" key={r.bookingRoom} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="room__img">
                <img src={r.image} alt={tr.name} loading="lazy" />
                {lang !== 'sq' && <span className="room__tag">{r.alb}</span>}
              </div>
              <div className="room__body">
                <h3>{tr.name}</h3>
                <p>{tr.note}</p>
                <ul className="room__facts">
                  <li>
                    <Icon name="size" /> {r.size} m²
                  </li>
                  <li>
                    <Icon name="users" /> {r.guests} {t.rooms.guests}
                  </li>
                  <li>
                    <Icon name="bed" /> {tr.beds}
                  </li>
                </ul>
                <div className="room__actions">
                  <a
                    className="btn btn--gold btn--sm"
                    href={booking({ room: r.bookingRoom })}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.rooms.book}
                  </a>
                  <a className="link" href="#visit">
                    {t.rooms.ask}
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <KilimBand className="kilim--bottom" />
    </section>
  )
}

function OldTown() {
  const { t, lang } = useI18n()
  return (
    <section className="oldtown section" id="old-town">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow reveal">{t.oldTown.eyebrow}</p>
          <h2 className="reveal">{t.oldTown.title}</h2>
          <p className="reveal muted">
            <Rich text={t.oldTown.lead} />
          </p>
        </div>
        <div className="bento">
          {places.map((p, i) => {
            const tr = t.oldTown.places[i]
            return (
              <article
                key={p.image}
                className={`place place--${p.size} reveal`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <img src={p.image} alt={tr.name} loading="lazy" />
                <div className="place__shade" />
                <div className="place__body">
                  <span className="place__dist">
                    <Icon name="pin" /> {tr.distance}
                  </span>
                  <h3>{tr.name}</h3>
                  {lang !== 'sq' && <p className="place__alb">{p.alb}</p>}
                  <p className="place__text">{tr.text}</p>
                </div>
                {p.credit && (
                  <small className="place__credit">
                    {t.hero.photo}: {p.credit}
                  </small>
                )}
              </article>
            )
          })}
          <article className="place place--note reveal">
            <Rosette className="place__rosette" />
            <h3>{t.oldTown.nearbyTitle}</h3>
            <ul>
              {t.oldTown.nearby.map((n) => (
                <li key={n.name}>
                  <strong>{n.name}</strong>
                  <span>{n.text}</span>
                </li>
              ))}
            </ul>
            <p className="muted small">{t.oldTown.staff}</p>
          </article>
        </div>
      </div>
    </section>
  )
}

function Table() {
  const { t } = useI18n()
  return (
    <section className="table section section--lime" id="table">
      <div className="container table__grid">
        <div className="table__images">
          <img className="reveal" src="/img/breakfast.jpg" alt={t.table.altBreakfast} />
          <img className="reveal" src="/img/pool.jpg" alt={t.table.altPool} />
        </div>
        <div className="table__copy">
          <p className="eyebrow reveal">{t.table.eyebrow}</p>
          <h2 className="reveal">
            {t.table.title1}
            <br /> {t.table.title2}
          </h2>
          <p className="reveal">
            <Rich text={t.table.p} />
          </p>
          <ul className="checks reveal">
            {t.table.checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const { t, lang } = useI18n()
  const [i, setI] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setI((n) => (n + 1) % reviews.length), 6500)
    return () => clearInterval(timer)
  }, [i])
  const r = reviews[i]
  return (
    <section className="reviews section section--walnut">
      <div className="container reviews__inner">
        <Rosette className="reviews__rosette" />
        <p className="eyebrow eyebrow--light">{t.reviews.eyebrow}</p>
        <div className="stars">
          {Array.from({ length: 5 }).map((_, k) => (
            <Icon key={k} name="star" />
          ))}
        </div>
        <blockquote key={i} className="review" lang="en">
          <h3>“{r.title}”</h3>
          <p>{r.text}</p>
        </blockquote>
        <div className="dots" role="tablist">
          {reviews.map((rv, k) => (
            <button
              key={rv.title}
              role="tab"
              aria-selected={k === i}
              aria-label={`${t.reviews.review} ${k + 1}`}
              className={k === i ? 'on' : ''}
              onClick={() => setI(k)}
            />
          ))}
        </div>
        {lang !== 'en' && <p className="reviews__note">{t.reviews.note}</p>}
        <a className="link link--light" href={TRIPADVISOR_URL} target="_blank" rel="noreferrer">
          {t.reviews.readMore} <Icon name="arrow" />
        </a>
      </div>
    </section>
  )
}

function Gallery() {
  const { t } = useI18n()
  const [open, setOpen] = useState<number | null>(null)
  useEffect(() => {
    if (open === null) return
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % gallery.length))
      if (e.key === 'ArrowLeft')
        setOpen((o) => (o === null ? o : (o - 1 + gallery.length) % gallery.length))
    }
    window.addEventListener('keydown', on)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', on)
      document.body.style.overflow = ''
    }
  }, [open])
  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <p className="eyebrow reveal">{t.gallery.eyebrow}</p>
            <h2 className="reveal">{t.gallery.title}</h2>
          </div>
          <p className="muted reveal">{t.gallery.hint}</p>
        </div>
        <div className="masonry">
          {gallery.map((src, k) => (
            <button key={src} className="masonry__item reveal" onClick={() => setOpen(k)}>
              <img src={src} alt={t.gallery.alts[k]} loading="lazy" />
              <span>{t.gallery.alts[k]}</span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button className="lightbox__close" aria-label={t.gallery.close} onClick={() => setOpen(null)}>
            <Icon name="close" />
          </button>
          <button
            className="lightbox__nav lightbox__nav--l"
            aria-label={t.gallery.prev}
            onClick={(e) => {
              e.stopPropagation()
              setOpen((open - 1 + gallery.length) % gallery.length)
            }}
          >
            <Icon name="left" />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={gallery[open]} alt={t.gallery.alts[open]} />
            <figcaption>
              {t.gallery.alts[open]} · {open + 1} / {gallery.length}
            </figcaption>
          </figure>
          <button
            className="lightbox__nav lightbox__nav--r"
            aria-label={t.gallery.next}
            onClick={(e) => {
              e.stopPropagation()
              setOpen((open + 1) % gallery.length)
            }}
          >
            <Icon name="right" />
          </button>
        </div>
      )}
    </section>
  )
}

function Visit() {
  const { t, lang } = useI18n()
  const [sent, setSent] = useState(false)
  return (
    <section className="visit section section--stone" id="visit">
      <div className="container visit__grid">
        <div className="visit__info">
          <p className="eyebrow eyebrow--light reveal">{t.visit.eyebrow}</p>
          <h2 className="reveal">{t.visit.title}</h2>
          <ul className="contact reveal">
            <li>
              <Icon name="pin" />
              <span>
                Lagjia Partizani, Rruga Shezai Como
                <br />
                6001 Gjirokastër, Albania
              </span>
            </li>
            <li>
              <Icon name="phone" />
              <span>
                <a href="tel:+355684099669">+355 68 409 9669</a>
                <br />
                <a href="tel:+355695687735">+355 69 568 7735</a>
              </span>
            </li>
            <li>
              <Icon name="clock" />
              <span>
                {t.visit.hours}
                <br />
                {t.visit.open}
              </span>
            </li>
          </ul>
          <ul className="travel reveal">
            <li>
              <Icon name="bus" />
              <strong>500 m</strong>
              <span>{t.visit.bus}</span>
            </li>
            <li>
              <Icon name="car" />
              <strong>60 km</strong>
              <span>{t.visit.sarande}</span>
            </li>
            <li>
              <Icon name="plane" />
              <strong>200 km</strong>
              <span>{t.visit.airport}</span>
            </li>
          </ul>
          <div className="map reveal">
            <iframe
              title={t.visit.mapTitle}
              loading="lazy"
              src={`https://maps.google.com/maps?q=40.07325,20.13760&z=16&hl=${lang}&output=embed`}
            />
            <a className="btn btn--gold btn--sm map__btn" href={MAPS_URL} target="_blank" rel="noreferrer">
              {t.visit.directions}
            </a>
          </div>
        </div>
        <form
          className="request reveal"
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
        >
          {sent ? (
            <div className="request__done">
              <Rosette className="request__rosette" />
              <h3>{t.visit.doneTitle}</h3>
              <p>{t.visit.doneText}</p>
              <button type="button" className="link" onClick={() => setSent(false)}>
                {t.visit.another}
              </button>
            </div>
          ) : (
            <>
              <h3>{t.visit.formTitle}</h3>
              <p className="muted small">{t.visit.formSub}</p>
              <div className="row">
                <label>
                  <span>{t.visit.name}</span>
                  <input required placeholder={t.visit.namePh} />
                </label>
                <label>
                  <span>{t.visit.email}</span>
                  <input required type="email" placeholder="you@example.com" />
                </label>
              </div>
              <div className="row">
                <label>
                  <span>{t.visit.arrival}</span>
                  <input type="date" />
                </label>
                <label>
                  <span>{t.visit.room}</span>
                  <select defaultValue="">
                    <option value="">{t.visit.anyRoom}</option>
                    {t.rooms.items.map((r) => (
                      <option key={r.name}>{r.name}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                <span>{t.visit.message}</span>
                <textarea rows={4} placeholder={t.visit.messagePh} />
              </label>
              <button className="btn btn--gold" type="submit">
                {t.visit.send} <Icon name="arrow" />
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useI18n()
  const nav = useNavItems()
  const booking = useBookingUrl()
  return (
    <footer className="footer">
      <KilimBand />
      <div className="container footer__grid">
        <div>
          <div className="brand brand--footer">
            <span className="brand__mark">
              <Rosette />
            </span>
            <span className="brand__text">
              <strong>Hotel Gjirokastra</strong>
              <small>Gjirokastër · Albania</small>
            </span>
          </div>
          <p className="muted-light small">{t.footer.tagline}</p>
        </div>
        <div>
          <h4>{t.footer.explore}</h4>
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </div>
        <div>
          <h4>{t.footer.follow}</h4>
          <a href="https://www.facebook.com/hotelgjirokastra/" target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href={TRIPADVISOR_URL} target="_blank" rel="noreferrer">
            Tripadvisor
          </a>
          <a href={booking()} target="_blank" rel="noreferrer">
            Booking.com
          </a>
        </div>
      </div>
      <div className="container footer__legal">
        <span>
          © {new Date().getFullYear()} Hotel Gjirokastra · {t.footer.prototype}
        </span>
        <span>{t.footer.credits}</span>
      </div>
    </footer>
  )
}

export default function App() {
  const { lang } = useI18n()
  useReveal(lang)
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Amenities />
        <Intro />
        <Rooms />
        <OldTown />
        <Table />
        <Reviews />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
