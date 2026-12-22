import type { AgeGroupOption, DurationOption, SortByOption, SpecialOption, TagOption } from '~/types/tour'

export const LIMIT_TOURS_IN_PAGE = 6
export const MAX_PRICE = 7500
export const DEMO_MAX_PRICE = 3000

export const CONTACT_EMAIL = 'help@example.com'
export const CONTACT_PHONE = '+7 700 000 00 00'

// value is what the database stores, label is what people see
type Option<T> = { value: T; label: string; icon?: string }

export const tagOptions: Option<TagOption>[] = [
  { value: 'Child Friendly', label: 'Child friendly' },
  { value: 'Taking extra precautions', label: 'Extra safety measures' },
  { value: 'Away from the chaos', label: 'Away from the crowds' },
  { value: 'Epic Challenges', label: 'Epic challenges' },
  { value: 'Virtual Experiences', label: 'Online tours' },
]

export const durationOptions: Option<DurationOption>[] = [
  { value: 'Upto 1 Hour', label: 'Up to 1 hour' },
  { value: '1 to 4 Hours', label: '1 to 4 hours' },
  { value: '4 Hours to 1 Day', label: '4 hours to 1 day' },
  { value: '1 to 3 Days', label: '1 to 3 days' },
  { value: '3 Days or More', label: '3 days or more' },
]

export const ageOptions: Option<AgeGroupOption>[] = [
  { value: '1 & Up', label: '1 and up' },
  { value: '3 & Up', label: '3 and up' },
  { value: '7 & Up', label: '7 and up' },
  { value: '13 & Up', label: '13 and up' },
  { value: '18 & Up', label: '18 and up' },
]

export const specialOptions: Option<SpecialOption>[] = [
  { value: 'Discounted deals', label: 'Discounted deals', icon: '/toures/icons/1.svg' },
  { value: 'Free Cancellations', label: 'Free cancellation', icon: '/toures/icons/2.svg' },
  { value: 'Entrada Specials', label: 'Touri specials', icon: '/toures/icons/3.svg' },
  { value: 'Private Groups', label: 'Private groups', icon: '/toures/icons/5.svg' },
  { value: 'New on Entrada', label: 'New on Touri', icon: '/toures/icons/6.svg' },
]

export const sortOptions: Option<SortByOption>[] = [
  { value: 'Rating', label: 'Rating' },
  { value: 'Relevance', label: 'Popularity' },
  { value: 'Price', label: 'Price' },
  { value: 'Title', label: 'Title' },
]

export const labelOf = (options: Option<string>[], value?: string) =>
  options.find(option => option.value === value)?.label ?? value ?? ''

// Pictures that can be used as an avatar without a link
export const avatarPresets = [
  '/scenes/kolsai-day-0.svg',
  '/scenes/charyn-golden-0.svg',
  '/scenes/assy-night-0.svg',
  '/scenes/registan-golden-2.svg',
  '/scenes/bozzhyra-dusk-1.svg',
  '/scenes/yurts-day-0.svg',
]

export const transportOptions = ['Meet at the start', 'Hotel pick-up', 'Airport transfer', 'My own car']

// Places in the mosaic of top destinations, 8 cards
export const spannings = ['col-span-2 row-span-2', '', '', '', '', 'col-span-2', '', '']
