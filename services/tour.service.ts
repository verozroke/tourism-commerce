import axios from 'axios'
import type { MessageResponse } from '~/types/response'
import type {
  AgeGroupOption,
  DurationOption,
  RegTourStatusType,
  Review,
  SortByOption,
  SpecialOption,
  TagOption,
  TourInfo,
} from '~/types/tour'

export type RegisterTourValidator = {
  date: Date
  travelers: string
  transports: string
  status: RegTourStatusType
  tourInfoId: string
  userId: string
}
export type LikeTourValidator = { userId: string; tourInfoId: string }
export type ReviewValidator = { title: string; text: string; userId: string; tourInfoId: string }

export type TourLengthQueryParams = {
  search?: string
  priceRange?: [minPrice: number, maxPrice: number]
  durations?: DurationOption[]
  ageGroups?: AgeGroupOption[]
  dateRange?: [from: string, to: string]
  specials?: SpecialOption[]
  tags?: TagOption[]
}
export type QueryParams = TourLengthQueryParams & {
  sortBy: SortByOption
  desc?: boolean
  limit: number
  page: number
}

class TourService {
  async registerToTour(body: RegisterTourValidator) {
    await axios.post('/registered-tours/registered-tour', body)
  }

  async cancelRegistration(id: string) {
    await axios.delete(`/registered-tours/registered-tour/${id}`)
  }

  async likeTour(body: LikeTourValidator) {
    const { data } = await axios.post<MessageResponse>('/likes/like', body)
    return data.message
  }

  async createReview(body: ReviewValidator) {
    const { data } = await axios.post<Review>('/reviews/review', body)
    return data
  }

  async deleteReview(id: string) {
    await axios.delete(`/reviews/review/${id}`)
  }

  async getFavourites(userId: string) {
    const { data } = await axios.get<TourInfo[]>(`/tour-infos/${userId}/favourites`)
    return data
  }

  async getPendings(userId: string) {
    const { data } = await axios.get<TourInfo[]>(`/registered-tours/${userId}/pending`)
    return data
  }

  async getCloseds(userId: string) {
    const { data } = await axios.get<TourInfo[]>(`/registered-tours/${userId}/closed`)
    return data
  }

  async getTourLength(query: TourLengthQueryParams) {
    const { data } = await axios.get<{ length: number }>(`/tour-infos/length?${this.getResultQuery(query)}`)
    return data.length
  }

  async getTourInfos(query: QueryParams) {
    const params = this.getResultQuery(query)
    params.set('sortBy', query.sortBy)
    params.set('desc', String(!!query.desc))
    params.set('page', String(query.page))
    params.set('limit', String(query.limit))
    const { data } = await axios.get<TourInfo[]>(`/tour-infos?${params}`)
    return data
  }

  async getFeaturedTours() {
    const { data } = await axios.get<TourInfo[]>('/tour-infos/featured')
    return data
  }

  async getTopDestinations() {
    const { data } = await axios.get<TourInfo[]>('/tour-infos/top-destinations')
    return data
  }

  async getTourInfoById(id: string) {
    const { data } = await axios.get<TourInfo>(`/tour-infos/tour-info/${id}`)
    return data
  }

  async search(query: string) {
    const { data } = await axios.get<TourInfo[]>(`/tour-infos/search/${encodeURIComponent(query)}`)
    return data
  }

  // Filters shared by the list and by the counter. An empty filter is left out, the server then ignores it.
  getResultQuery({ tags, ageGroups, specials, durations, priceRange, dateRange, search }: TourLengthQueryParams) {
    const params = new URLSearchParams()
    const add = (key: string, values: string[] = []) => values.forEach(value => params.append(`${key}[]`, value))

    add('tags', tags)
    add('ageGroups', ageGroups)
    add('specials', specials)
    add('durations', durations)
    add('priceRange', (priceRange ?? [0, MAX_PRICE]).map(String))
    const [from, to] = dateRange ?? ['', '']
    // Without an upper limit the server shows only tours that have already started
    add('dateRange', [from || '1970-01-01', to ? `${to}T23:59:59` : inTwoYears()])
    if (search) params.set('search', search)

    return params
  }
}

const MAX_PRICE = 7500
const inTwoYears = () => {
  const date = new Date()
  date.setFullYear(date.getFullYear() + 2)
  return date.toISOString().slice(0, 10)
}

export default new TourService()
