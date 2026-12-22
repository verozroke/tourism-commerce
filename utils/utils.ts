import type { TourInfo } from '~/types/tour'

export const debounce = (fn: Function, ms = 300) => {
  let timeoutId: ReturnType<typeof setTimeout>
  return function (this: any, ...args: any[]) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn.apply(this, args), ms)
  }
}

// Works without the clipboard permission too (http, frames)
export const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;opacity:0'
    document.body.appendChild(area)
    area.select()
    let done = false
    try { done = document.execCommand('copy') } catch { /* the caller tells the user */ }
    area.remove()
    return done
  }
}

export function isValidUrl(url: string) {
  try {
    return ['http:', 'https:'].includes(new URL(url).protocol)
  } catch {
    return false
  }
}

export const isEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email ?? '')

export function isValidDateFormat(dateString: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false
  const [year, month, day] = dateString.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.getFullYear() === year && date.getMonth() + 1 === month && date.getDate() === day
}

export const formatDate = (date: Date | string) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

// Local date for <input type="date">
export const toInputDate = (date: Date | string) => {
  const d = new Date(date)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}

export const formatPrice = (price: number) => `$${Number(price).toLocaleString('en-US')}`

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

// Text from the server when it has one ("Email already taken"), otherwise ours
export const errorMessage = (error: any, fallback: string) => {
  const message = error?.response?.data?.message
  return (Array.isArray(message) ? message[0] : message) || fallback
}
export const isUnauthorized = (error: any) => error?.response?.status === 401

export const scrollRow = (row: HTMLElement | null | undefined, direction: 1 | -1) =>
  row?.scrollTo({ left: row.scrollLeft + direction * row.clientWidth * 0.85, behavior: 'smooth' })

const RECENT_KEY = 'recentlyViewed'
export function getRecentlyViewed(): TourInfo[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]')
  } catch {
    return []
  }
}
export function addToRecentlyViewed(item: TourInfo) {
  const items = [item, ...getRecentlyViewed().filter(tour => tour.id !== item.id)].slice(0, 10)
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(items)) } catch { /* private mode */ }
}

// Where to go after login: only a page of this site
export const redirectTarget = (value: unknown) =>
  typeof value === 'string' && /^\/(?![/\\])/.test(value) && !/^\/(login|register)/.test(value) ? value : '/toures'
