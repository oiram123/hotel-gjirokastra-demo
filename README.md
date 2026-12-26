# Hotel Gjirokastra — website prototype

A modern redesign prototype for https://www.hotelgjirokastra.com/, themed on the
"City of Stone": limestone & whitewash, grey slate roofs, walnut wood, kilim red
and brass.

```sh
pnpm install
pnpm dev      # http://localhost:5173
pnpm build
```

## Structure

- `src/App.tsx` — all page sections (nav, hero + booking bar, amenities, intro,
  rooms carousel, old town, dining, reviews, gallery + lightbox, contact, footer)
- `src/data.ts` — language-independent content (images, room sizes, links, guest reviews)
- `src/i18n/` — translations: `en.ts` is the source, plus `sq`, `el`, `de`, `fr`, `it`, `es`.
  Each file is type-checked against English, so a missing text fails the build.
  Language is picked from `?lang=xx`, then the saved choice, then the browser language.
- `src/Icons.tsx` — inline icons and decorative motifs (carved-ceiling rosette,
  kilim band, tower-house skyline)
- `src/index.css` — theme and layout
- `public/img/` — optimised photos

## Notes

- Hotel photos are taken from the current hotelgjirokastra.com gallery.
- The hero photo (Wolfgang Sauber, CC BY-SA 4.0) and old-town photos (bazaar,
  Bazaar Mosque, Blue Eye) are from Wikimedia Commons
  under CC BY / CC BY-SA; credits are shown on hover on each card.
- "Book" buttons link to the existing Booking.com listing with dates/guests prefilled.
- The request form is UI-only (nothing is sent).
- Flags come from the `flag-icons` package (MIT), see `src/LangMenu.tsx`.
- Translations are machine-quality drafts and should be reviewed by native speakers,
  especially Albanian and Greek. Guest reviews stay in their original English.
