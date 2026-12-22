import type { RegisteredTour, Review, TourInfo } from '~/types/tour'
import type { Like, TourGuide } from '~/types/client'
import type { User } from '~/types/user'
import { guides, tours, travellers, type DemoTour } from './content'

// Everything a visitor can change. It is kept in localStorage when the browser allows it.
type State = {
  session: string | null
  users: User[]
  bookings: RegisteredTour[]
  likes: Like[]
  reviews: Review[]
  emails: string[]
}

const KEY = 'touri-demo-v1'
export const DEMO_USER = { id: 'demo-user', email: 'dana@example.com', name: 'Dana', password: 'demo-tour' }

const DAY = 864e5
const now = new Date()
const stamp = (time = Date.now()) => ({ createdAt: new Date(time), updatedAt: new Date(time) })

// The next start date of a tour after today, so the catalogue never gets old
const nextDate = ({ months, day }: DemoTour) => {
  for (let i = 0; i < 24; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() + i, day, 9)
    if (months.includes(date.getMonth() + 1) && date.getTime() > now.getTime() + 3 * DAY) return date
  }
  return new Date(now.getTime() + 30 * DAY)
}

const traveller = (key: string): User => ({
  id: `traveller-${key}`, email: `${key}@example.com`, name: travellers[key], avatarUrl: '', ...stamp(),
})

const buildTour = (tour: DemoTour): TourInfo => {
  const { id } = tour
  const row = (kind: string, index: number) => ({ id: `${id}-${kind}-${index}`, tourInfoId: id, ...stamp() })
  const named = <T extends string>(kind: string, names: T[]) => names.map((name, i) => ({ ...row(kind, i), name }))

  return {
    id,
    title: tour.title,
    location: tour.location,
    price: tour.price,
    rate: tour.rate,
    rateAmount: tour.rateAmount,
    isFeatured: !!tour.featured,
    date: nextDate(tour),
    description: tour.description,
    activity: tour.activity,
    physical: tour.physical,
    groupSize: tour.groupSize,
    season: tour.season,
    inclusionText: tour.inclusionText,
    images: tour.images.map((imageUrl, i) => ({ ...row('image', i), imageUrl, alt: `${tour.title}, picture ${i + 1}` })),
    duration: named('duration', [tour.duration])[0],
    ageGroup: named('age', [tour.age])[0],
    tags: named('tag', tour.tags),
    specials: named('special', tour.specials),
    itineraries: tour.days.map((text, i) => ({ ...row('day', i), dayNumber: String(i + 1), text })),
    inclusions: [
      ...tour.plus.map((text, i) => ({ ...row('plus', i), type: 'Plus' as const, text, userId: '' })),
      ...tour.minus.map((text, i) => ({ ...row('minus', i), type: 'Minus' as const, text, userId: '' })),
    ],
    faqs: tour.faqs.map(([question, answer], i) => ({ ...row('faq', i), question, answer })),
    ...stamp(),
  }
}

export const tourInfos = tours.map(buildTour)
export const tourGuides: TourGuide[] = guides.map(guide => ({
  ...guide, facebookLink: '', instagramLink: '', twitterLink: '', ...stamp(),
}))

const seedReviews = (): (Review & { user: User })[] =>
  tours.flatMap(tour =>
    tour.reviews.map(([author, daysAgo, title, text], i) => ({
      id: `${tour.id}-review-${i}`, title, text, tourInfoId: tour.id, userId: `traveller-${author}`,
      user: traveller(author), ...stamp(now.getTime() - daysAgo * DAY),
    })))
export const sampleReviews = seedReviews()

const booking = (tourInfoId: string, days: number, travelers: string, transports: string, status: 'pending' | 'closed'): RegisteredTour => ({
  id: `booking-${tourInfoId}`, tourInfoId, travelers, transports, status, userId: DEMO_USER.id,
  date: days > 0 ? tourInfos.find(t => t.id === tourInfoId)!.date : new Date(now.getTime() + days * DAY),
  ...stamp(now.getTime() - 20 * DAY),
})

const freshState = (): State => ({
  session: null,
  users: [{ id: DEMO_USER.id, email: DEMO_USER.email, name: DEMO_USER.name, avatarUrl: '', ...stamp() }],
  bookings: [
    booking('samarkand-evening', 1, '2 adults', 'Airport transfer', 'pending'),
    booking('charyn-canyon', -64, '2 adults, 1 child', 'Hotel pick-up', 'closed'),
    booking('big-almaty-lake', -120, '1 adult', 'Hotel pick-up', 'closed'),
  ],
  likes: ['song-kul-yurts', 'bozzhyra-ustyurt', 'assy-stargazing'].map(tourInfoId => ({
    id: `like-${tourInfoId}`, tourInfoId, userId: DEMO_USER.id, ...stamp(),
  })),
  reviews: [],
  emails: [],
})

const load = (): State => {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved) return { ...freshState(), ...JSON.parse(saved) }
  } catch { /* storage is closed: the demo lives until the page is reloaded */ }
  return freshState()
}

export const state = load()
export const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* see load() */ }
}
export const reset = () => {
  const session = state.session === DEMO_USER.id ? DEMO_USER.id : null
  Object.assign(state, freshState(), { session })
  save()
}

// Passwords stay in memory on purpose: somebody may type a real one here
export const passwords = new Map<string, string>([[DEMO_USER.id, DEMO_USER.password]])
