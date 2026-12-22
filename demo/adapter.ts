import { AxiosError, type AxiosAdapter, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import type { TourInfo } from '~/types/tour'
import type { User } from '~/types/user'
import { passwords, reset, sampleReviews, save, state, tourGuides, tourInfos } from './db'

// The part of tourism-commerce-backend that the site uses, in the browser.
type Ctx = { params: string[]; query: URLSearchParams; body: any }
type Route = [method: string, path: RegExp, handler: (ctx: Ctx) => unknown]

const LATENCY = 180
const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
const stamp = () => ({ createdAt: new Date(), updatedAt: new Date() })

class HttpError extends Error {
  constructor(public status: number, message: string) { super(message) }
}

const me = () => {
  const user = state.users.find(u => u.id === state.session)
  if (!user) throw new HttpError(401, 'Unauthorized')
  return user
}
const self = (id: string) => {
  const user = me()
  if (user.id !== id) throw new HttpError(403, 'Forbidden')
  return user
}
const required = (body: any, keys: string[]) => {
  for (const key of keys) if (!body?.[key]) throw new HttpError(400, `${key} should not be empty`)
}

const list = (query: URLSearchParams, key: string) => {
  const values = query.getAll(`${key}[]`)
  return values.length ? values : null
}

// Same meaning as the "where" in tour-infos.service.ts
const filterTours = (query: URLSearchParams) => {
  const [from, to] = query.getAll('dateRange[]')
  const [min, max] = query.getAll('priceRange[]').map(Number)
  const after = from ? new Date(from) : new Date(0)
  const before = to ? new Date(to) : new Date()
  const search = (query.get('search') ?? '').trim().toLowerCase()
  const durations = list(query, 'durations'), ages = list(query, 'ageGroups')
  const tags = list(query, 'tags'), specials = list(query, 'specials')

  return tourInfos.filter(tour =>
    tour.date >= after && tour.date <= before &&
    tour.price >= (min || 0) && tour.price <= (max || 7500) &&
    (!durations || durations.includes(tour.duration.name)) &&
    (!ages || ages.includes(tour.ageGroup.name)) &&
    (!specials || tour.specials.some(s => specials.includes(s.name))) &&
    (!tags || tour.tags.some(t => tags.includes(t.name))) &&
    matches(tour, search))
}
const matches = (tour: TourInfo, q: string) => !q || `${tour.title} ${tour.location}`.toLowerCase().includes(q)

const SORT: Record<string, (tour: TourInfo) => number | string> = {
  Rating: t => t.rate, Relevance: t => t.rateAmount, Price: t => t.price, Title: t => t.title,
}
const sortTours = (tours: TourInfo[], by: string, desc: boolean) => {
  const key = SORT[by] ?? SORT.Rating
  return [...tours].sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0) * (desc ? -1 : 1))
}

const withPeople = (tour: TourInfo): TourInfo => ({
  ...tour,
  likes: state.likes.filter(l => l.tourInfoId === tour.id),
  registeredTours: state.bookings.filter(b => b.tourInfoId === tour.id),
  reviews: [
    ...state.reviews.filter(r => r.tourInfoId === tour.id).map(r => ({ ...r, user: state.users.find(u => u.id === r.userId)! })),
    ...sampleReviews.filter(r => r.tourInfoId === tour.id),
  ],
})
const booked = (userId: string, status: string) =>
  tourInfos.filter(t => state.bookings.some(b => b.tourInfoId === t.id && b.userId === userId && b.status === status))
const changeUser = (what: string, apply: (user: User, body: any) => void) => ({ params: [id], body }: Ctx) => {
  apply(self(id), body)
  return { message: `Changed ${what} successfully` }
}

const routes: Route[] = [
  ['post', /^\/auth\/signup$/, ({ body }) => {
    required(body, ['email', 'name', 'password'])
    if (state.users.some(u => u.email === body.email)) throw new HttpError(400, 'Email already taken')
    const user: User = { id: newId(), email: body.email, name: body.name, avatarUrl: '', ...stamp() }
    state.users.push(user)
    passwords.set(user.id, body.password)
    return { message: 'Signed up successfully' }
  }],
  ['post', /^\/auth\/signin$/, ({ body }) => {
    const user = state.users.find(u => u.email === body.email)
    if (!user) throw new HttpError(400, 'Wrong credentials')
    if (passwords.has(user.id) && passwords.get(user.id) !== body.password) throw new HttpError(400, 'Passwords does not match')
    state.session = user.id
    return { message: 'Signed in successfully' }
  }],
  ['get', /^\/auth\/signout$/, () => { state.session = null; return { message: 'Signed out successfully' } }],

  ['get', /^\/users\/hash$/, () => {
    const user = me(), mine = (row: { userId: string }) => row.userId === user.id
    return { user: { ...user, likes: state.likes.filter(mine), registeredTours: state.bookings.filter(mine), reviews: state.reviews.filter(mine) } }
  }],
  ['patch', /^\/users\/([^/]+)\/avatar$/, changeUser('avatar', (u, b) => { u.avatarUrl = b.avatarUrl })],
  ['patch', /^\/users\/([^/]+)\/name$/, changeUser('name', (u, b) => { u.name = b.name })],
  ['patch', /^\/users\/([^/]+)\/email$/, changeUser('email', (u, b) => {
    if (state.users.some(other => other !== u && other.email === b.email)) throw new HttpError(400, 'Email already taken')
    u.email = b.email
  })],
  ['patch', /^\/users\/([^/]+)\/password$/, changeUser('password', (u, b) => {
    if (passwords.has(u.id) && passwords.get(u.id) !== b.oldPassword) throw new HttpError(400, 'Incorrect password')
    passwords.set(u.id, b.newPassword)
  })],

  ['get', /^\/tour-infos$/, ({ query }) => {
    const limit = Number(query.get('limit')) || 6, page = Number(query.get('page')) || 1
    return sortTours(filterTours(query), query.get('sortBy') ?? 'Rating', query.get('desc') === 'true').slice((page - 1) * limit, page * limit)
  }],
  ['get', /^\/tour-infos\/length$/, ({ query }) => ({ length: filterTours(query).length })],
  ['get', /^\/tour-infos\/featured$/, () => tourInfos.filter(t => t.isFeatured).slice(0, 6)],
  ['get', /^\/tour-infos\/top-destinations$/, () => sortTours(tourInfos, 'Rating', true).slice(0, 9)],
  ['get', /^\/tour-infos\/search\/(.+)$/, ({ params: [q] }) => tourInfos.filter(t => matches(t, q.trim().toLowerCase())).slice(0, 5)],
  ['get', /^\/tour-infos\/tour-info\/([^/]+)$/, ({ params: [id] }) => {
    const tour = tourInfos.find(t => t.id === id)
    if (!tour) throw new HttpError(400, `No tour info found for id ${id}`)
    return withPeople(tour)
  }],
  ['get', /^\/tour-infos\/([^/]+)\/favourites$/, ({ params: [id] }) => {
    self(id)
    return tourInfos.filter(t => state.likes.some(l => l.userId === id && l.tourInfoId === t.id))
  }],

  ['post', /^\/likes\/like$/, ({ body: { tourInfoId } }) => {
    const user = me(), old = state.likes.findIndex(l => l.userId === user.id && l.tourInfoId === tourInfoId)
    if (old >= 0) {
      state.likes.splice(old, 1)
      return { message: 'Removed from your favourites' }
    }
    state.likes.push({ id: newId(), userId: user.id, tourInfoId, ...stamp() })
    return { message: 'Added to your favourites' }
  }],

  ['post', /^\/registered-tours\/registered-tour$/, ({ body }) => {
    const user = me()
    required(body, ['date', 'travelers', 'transports', 'status', 'tourInfoId'])
    const row = { ...body, id: newId(), userId: user.id, ...stamp() }
    state.bookings.unshift(row)
    return row
  }],
  ['delete', /^\/registered-tours\/registered-tour\/([^/]+)$/, ({ params: [id] }) => {
    const user = me(), i = state.bookings.findIndex(b => b.id === id && b.userId === user.id)
    if (i < 0) throw new HttpError(400, `No registeredTour found for id ${id}`)
    return state.bookings.splice(i, 1)[0]
  }],
  ['get', /^\/registered-tours\/([^/]+)\/(pending|closed)$/, ({ params: [id, status] }) => { self(id); return booked(id, status) }],

  ['post', /^\/reviews\/review$/, ({ body }) => {
    const user = me()
    required(body, ['title', 'text', 'tourInfoId'])
    const row = { id: newId(), title: body.title, text: body.text, tourInfoId: body.tourInfoId, userId: user.id, ...stamp() }
    state.reviews.unshift(row)
    return row
  }],
  ['delete', /^\/reviews\/review\/([^/]+)$/, ({ params: [id] }) => {
    const user = me(), i = state.reviews.findIndex(r => r.id === id && r.userId === user.id)
    if (i < 0) throw new HttpError(400, `No review found for id ${id}`)
    return state.reviews.splice(i, 1)[0]
  }],

  ['post', /^\/emails\/email$/, ({ body: { email } }) => {
    if (state.emails.includes(email)) throw new HttpError(400, 'Email already exist')
    state.emails.push(email)
    return { message: 'Email submitted successfully. We will reply to you soon.' }
  }],
  ['get', /^\/tour-guides$/, () => tourGuides],

  // Only in the demo
  ['post', /^\/demo\/message$/, () => ({ message: 'Demo: the message was not sent anywhere, but the form works.' })],
  ['post', /^\/demo\/reset$/, () => { reset(); return { message: 'Sample data is back to the start' } }],
]

export const demoAdapter: AxiosAdapter = async (config: InternalAxiosRequestConfig) => {
  await new Promise(resolve => setTimeout(resolve, LATENCY))

  const url = new URL(config.url ?? '/', 'https://demo.local')
  const method = (config.method ?? 'get').toLowerCase()
  const body = typeof config.data === 'string' && config.data ? JSON.parse(config.data) : config.data ?? {}
  const respond = (status: number, data: unknown): AxiosResponse =>
    // A copy, as from a real server: the page must not change the "database" by reference
    ({ data: JSON.parse(JSON.stringify(data)), status, statusText: '', headers: {}, config })

  try {
    for (const [verb, path, handler] of routes) {
      const match = verb === method && url.pathname.match(path)
      if (!match) continue
      const data = handler({ params: match.slice(1).map(decodeURIComponent), query: url.searchParams, body })
      if (method !== 'get' || url.pathname === '/auth/signout') save()
      return respond(200, data)
    }
    throw new HttpError(404, `${method} ${url.pathname} is not in the demo`)
  } catch (error) {
    if (!(error instanceof HttpError)) throw error
    const response = respond(error.status, { statusCode: error.status, message: error.message })
    throw new AxiosError(error.message, String(error.status), config, null, response)
  }
}
