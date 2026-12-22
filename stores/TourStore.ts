import { defineStore } from 'pinia'
import type { LocationQuery } from 'vue-router'
import { useToast } from '~/hooks/use-toast'
import tourService, { type TourLengthQueryParams } from '~/services/tour.service'
import tourGuideService from '~/services/tour-guide.service'
import { useUserStore } from './UserStore'
import type {
  AgeGroupOption,
  DurationOption,
  SliderValue,
  SortByOption,
  SpecialOption,
  TagOption,
  TourInfo,
} from '~/types/tour'
import type { DestinationCard, TourGuide } from '~/types/client'
import {
  ageOptions, DEMO_MAX_PRICE, durationOptions, labelOf, LIMIT_TOURS_IN_PAGE, MAX_PRICE, spannings, specialOptions, tagOptions,
} from '~/constants/constants'
import { debounce, formatPrice, isUnauthorized } from '~/utils/utils'

export const useTourStore = defineStore('TourStore', () => {
  const { toast } = useToast()
  const userStore = useUserStore()
  const maxPrice = useRuntimeConfig().public.demo ? DEMO_MAX_PRICE : MAX_PRICE

  // Data
  const tourInfos = ref<TourInfo[]>([])
  const guides = ref<TourGuide[]>([])
  const tourInfosLoading = ref<boolean>(true)
  const featuredTours = ref<TourInfo[]>([])
  const destinations = ref<TourInfo[]>([])
  const destinationCards = computed<DestinationCard[]>(() =>
    destinations.value.slice(0, spannings.length).map((destination, index) => ({
      id: destination.id,
      title: destination.title,
      spanning: spannings[index] ?? '',
      category: destination.location,
      rate: destination.rate,
      // the second picture: the first one is on the card of the same tour above
      imageLink: (destination.images?.[1] ?? destination.images?.[0])?.imageUrl ?? '',
    })))

  // Filters
  const search = ref<string>('')
  const sortBy = ref<SortByOption>('Rating')
  const desc = ref<boolean>(true)
  const tags = ref<TagOption[]>([])
  const durations = ref<DurationOption[]>([])
  const ageGroups = ref<AgeGroupOption[]>([])
  const specials = ref<SpecialOption[]>([])
  const fromDate = ref<string>('')
  const toDate = ref<string>('')
  const priceSliderValue = ref<SliderValue>([0, maxPrice])

  // Pagination
  const page = ref<number>(1)
  const resultsLength = ref<number>(0)
  const pagesLength = computed(() => Math.max(1, Math.ceil(resultsLength.value / LIMIT_TOURS_IN_PAGE)))
  const firstShown = computed(() => (page.value - 1) * LIMIT_TOURS_IN_PAGE + 1)
  const lastShown = computed(() => Math.min(resultsLength.value, page.value * LIMIT_TOURS_IN_PAGE))

  const filters = (): TourLengthQueryParams => ({
    search: search.value.trim(),
    priceRange: priceSliderValue.value,
    ageGroups: ageGroups.value,
    dateRange: [fromDate.value, toDate.value],
    durations: durations.value,
    specials: specials.value,
    tags: tags.value,
  })

  // Every chosen filter with a way to remove it
  const activeFilters = computed(() => {
    const drop = <T>(list: Ref<T[]>, value: T) => () => { list.value = list.value.filter(item => item !== value) }
    const [min, max] = priceSliderValue.value
    return [
      ...(search.value.trim() ? [{ label: `“${search.value.trim()}”`, remove: () => { search.value = '' } }] : []),
      ...(fromDate.value ? [{ label: `From ${fromDate.value}`, remove: () => { fromDate.value = '' } }] : []),
      ...(toDate.value ? [{ label: `Until ${toDate.value}`, remove: () => { toDate.value = '' } }] : []),
      ...(min > 0 || max < maxPrice ? [{ label: `${formatPrice(min)} to ${formatPrice(max)}`, remove: () => { priceSliderValue.value = [0, maxPrice] } }] : []),
      ...specials.value.map(value => ({ label: labelOf(specialOptions, value), remove: drop(specials as Ref<string[]>, value) })),
      ...tags.value.map(value => ({ label: labelOf(tagOptions, value), remove: drop(tags as Ref<string[]>, value) })),
      ...durations.value.map(value => ({ label: labelOf(durationOptions, value), remove: drop(durations as Ref<string[]>, value) })),
      ...ageGroups.value.map(value => ({ label: `Age ${labelOf(ageOptions, value)}`, remove: drop(ageGroups as Ref<string[]>, value) })),
    ]
  })

  const resetFilters = () => {
    search.value = fromDate.value = toDate.value = ''
    tags.value = []
    durations.value = []
    ageGroups.value = []
    specials.value = []
    priceSliderValue.value = [0, maxPrice]
  }

  // Links like /toures?q=charyn&special=Discounted deals, with the names people see
  const setFromQuery = (query: LocationQuery) => {
    const text = (key: string) => String(query[key] ?? '')
    resetFilters()
    search.value = text('q')
    fromDate.value = text('from')
    toDate.value = text('to')
    specials.value = specialOptions.filter(option => option.label === text('special')).map(option => option.value)
    tags.value = tagOptions.filter(option => option.label === text('tag')).map(option => option.value)
  }

  // Async methods
  let lastRequest = 0
  const load = async () => {
    const request = ++lastRequest
    tourInfosLoading.value = true
    try {
      const [tours, length] = await Promise.all([
        tourService.getTourInfos({ ...filters(), sortBy: sortBy.value, desc: desc.value, limit: LIMIT_TOURS_IN_PAGE, page: page.value }),
        tourService.getTourLength(filters()),
      ])
      if (request !== lastRequest) return
      tourInfos.value = tours
      resultsLength.value = length
      tourInfosLoading.value = false
    } catch (error) {
      if (request !== lastRequest) return
      tourInfosLoading.value = false
      if (isUnauthorized(error)) userStore.askToLogin()
      else toast.error({ message: 'Could not get tours' })
    }
  }

  // A changed filter starts from the first page
  const getTourInfos = () => { page.value = 1; return load() }
  const getTourInfosWithDebounce = debounce(getTourInfos, 300)
  const getPage = (value: number) => { page.value = value; return load() }

  const getFeaturedTours = async () => {
    try {
      featuredTours.value = await tourService.getFeaturedTours()
    } catch {
      toast.error({ message: 'Could not get tours' })
    }
  }

  const getTopDestinations = async () => {
    try {
      destinations.value = await tourService.getTopDestinations()
    } catch {
      toast.error({ message: 'Could not get top destinations' })
    }
  }

  const getTourGuides = async () => {
    try {
      guides.value = await tourGuideService.getTourGuides()
    } catch {
      toast.error({ message: 'Could not get guides' })
    }
  }

  return {
    maxPrice, tourInfos, tourInfosLoading, featuredTours, destinations, destinationCards, guides,
    search, sortBy, desc, tags, durations, ageGroups, specials, fromDate, toDate, priceSliderValue,
    activeFilters, resetFilters, setFromQuery,
    page, pagesLength, resultsLength, firstShown, lastShown,
    getTourInfos, getTourInfosWithDebounce, getPage, getFeaturedTours, getTopDestinations, getTourGuides,
  }
})
