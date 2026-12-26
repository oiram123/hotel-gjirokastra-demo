/**
 * Language-independent content. All visible wording lives in src/i18n/*.ts,
 * matched to these entries by position.
 */
export const BOOKING_URL = 'https://www.booking.com/hotel/al/hotel-gjirokastra.html'
export const MAPS_URL =
  'https://www.google.com/maps/dir/Current+Location/40.07325030977552,20.137596130371094'
export const TRIPADVISOR_URL =
  'https://www.tripadvisor.com/Hotel_Review-g318867-d2235644-Reviews-Hotel_Gjirokastra-Gjirokaster_Gjirokaster_County.html'

export const rooms = [
  { alb: 'Dhomë dyshe', size: 18, guests: 2, image: '/img/room-double.jpg', bookingRoom: '44881301' },
  { alb: 'Dhomë me dy shtretër', size: 15, guests: 2, image: '/img/room-twin.jpg', bookingRoom: '44881302' },
  { alb: 'Dhomë treshe', size: 25, guests: 3, image: '/img/room-loft.jpg', bookingRoom: '44881303' },
  { alb: 'Suitë', size: 40, guests: 4, image: '/img/room-suite.jpg', bookingRoom: '44881305' },
  { alb: 'Odë katërshe', size: 40, guests: 4, image: '/img/room-oda.jpg', bookingRoom: '44881307' },
]

export const amenityIcons = ['pool', 'parking', 'wifi', 'dining', 'bell', 'leaf']

export const places: {
  alb: string
  image: string
  credit?: string
  size: 'tall' | 'wide' | 'normal'
}[] = [
  { alb: 'Kalaja e Gjirokastrës', image: '/img/castle-window.jpg', size: 'tall' },
  {
    alb: 'Pazari i Vjetër',
    image: '/img/bazaar.jpg',
    credit: 'David Stanley, CC BY 2.0, via Wikimedia Commons',
    size: 'wide',
  },
  {
    alb: 'Xhamia e Pazarit',
    image: '/img/mosque.jpg',
    credit: 'Wolfgang Sauber, CC BY-SA 4.0, via Wikimedia Commons',
    size: 'normal',
  },
  {
    alb: 'Syri i Kaltër',
    image: '/img/blue-eye.jpg',
    credit: 'Calistemon, CC BY-SA 4.0, via Wikimedia Commons',
    size: 'normal',
  },
]

/** Real guest reviews from the old site — kept in their original language. */
export const reviews = [
  {
    title: 'Best hotel we’ve stayed at in Europe',
    text: 'Perfect location above the bazaar and below the castle. Fantastic views from the balcony. Very cozy room with extra blankets. Breakfast was phenomenal! Stop looking and just stay here!',
  },
  {
    title: 'Wonderful, family-owned with a great location',
    text: 'Beautiful, comfortable room with traditional decor. Just a few minutes from the castle and the bazaar. Very friendly staff. Wonderful breakfast.',
  },
  {
    title: 'Great base for exploring lovely Gjirokastra',
    text: 'Very central and yet calm location just below the castle and around the corner from the bazaar. The manager is an endless source of good advice — from tours to onward travel.',
  },
  {
    title: 'Exceptional',
    text: 'Friendly hosts, amazing view over the city and mountains. Best breakfast in Albania so far. Thank you!',
  },
  {
    title: 'What a great find!',
    text: 'Location absolutely amazing! Authentic Albanian inn, very clean, amazing staff. Great breakfast! I would highly recommend!',
  },
]

export const gallery = [
  '/img/facade.jpg',
  '/img/door.jpg',
  '/img/pool-2.jpg',
  '/img/ceiling.jpg',
  '/img/windows.jpg',
  '/img/stone-arch.jpg',
  '/img/pergola.jpg',
  '/img/night.jpg',
  '/img/restaurant.jpg',
]
