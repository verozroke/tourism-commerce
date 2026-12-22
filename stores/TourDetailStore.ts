import { defineStore } from 'pinia'
import { useToast } from '~/hooks/use-toast'
import tourService from '~/services/tour.service'
import { useUserStore } from './UserStore'
import type { TourInfo } from '~/types/tour'
import { addToRecentlyViewed, errorMessage, isUnauthorized, isValidDateFormat, plural, toInputDate } from '~/utils/utils'
import { transportOptions } from '~/constants/constants'

export const useTourDetailStore = defineStore('TourDetailStore', () => {
  const { toast } = useToast()
  const userStore = useUserStore()

  const tourInfo = ref<TourInfo | null>(null)
  const status = ref<'loading' | 'ready' | 'missing'>('loading')
  const isLiked = computed(() => !!tourInfo.value && userStore.isLiked(tourInfo.value.id))
  const itineraries = computed(() => [...(tourInfo.value?.itineraries ?? [])].sort((a, b) => Number(a.dayNumber) - Number(b.dayNumber)))

  // Booking form
  const formDate = ref<string>('')
  const formAdults = ref<number>(2)
  const formChildren = ref<number>(0)
  const formTransports = ref<string>(transportOptions[0])
  const isBooking = ref(false)
  const isBooked = ref(false)
  const people = computed(() => formAdults.value + formChildren.value)
  const total = computed(() => (tourInfo.value?.price ?? 0) * people.value)

  // Only those who have been on the tour write about it
  const canReview = computed(() =>
    !!userStore.user?.registeredTours?.some(booking => booking.status === 'closed' && booking.tourInfoId === tourInfo.value?.id))

  const resetForm = () => {
    formDate.value = tourInfo.value ? toInputDate(tourInfo.value.date) : ''
    formAdults.value = Math.min(2, tourInfo.value?.groupSize ?? 2)
    formChildren.value = 0
    formTransports.value = transportOptions[0]
    isBooked.value = false
  }

  const getTourInfoById = async (id: string) => {
    if (tourInfo.value?.id !== id) {
      tourInfo.value = null
      status.value = 'loading'
    }
    try {
      tourInfo.value = await tourService.getTourInfoById(id)
      status.value = 'ready'
      resetForm()
      addToRecentlyViewed(tourInfo.value)
    } catch (error) {
      if (isUnauthorized(error)) {
        userStore.askToLogin()
        return
      }
      status.value = 'missing'
    }
  }

  const registerToTour = async () => {
    if (!tourInfo.value) return
    if (!isValidDateFormat(formDate.value) || formDate.value < toInputDate(new Date())) {
      toast.error({ message: 'Choose a date from today on' })
      return
    }
    if (!userStore.user) {
      toast.success({ message: 'Log in to book this tour' })
      userStore.askToLogin()
      return
    }
    const travelers = [plural(formAdults.value, 'adult'), formChildren.value ? plural(formChildren.value, 'child', 'children') : '']
    try {
      isBooking.value = true
      await tourService.registerToTour({
        date: new Date(`${formDate.value}T09:00:00`),
        travelers: travelers.filter(Boolean).join(', '),
        transports: formTransports.value,
        status: 'pending',
        userId: userStore.user.id,
        tourInfoId: tourInfo.value.id,
      })
      await userStore.fetchUser()
      isBooked.value = true
      toast.success({ message: 'Booked. The tour is in “My tours”.' })
    } catch (error) {
      toast.error({ message: errorMessage(error, 'Could not book this tour') })
    } finally {
      isBooking.value = false
    }
  }

  const likeTour = async () => {
    if (tourInfo.value) await userStore.likeTour(tourInfo.value.id)
  }

  const reload = async () => {
    if (tourInfo.value) tourInfo.value = await tourService.getTourInfoById(tourInfo.value.id)
  }

  const addReview = async (title: string, text: string) => {
    try {
      await tourService.createReview({ title, text, tourInfoId: tourInfo.value!.id, userId: userStore.user!.id })
      await reload()
      toast.success({ message: 'Thank you, your review is published' })
      return true
    } catch (error) {
      toast.error({ message: errorMessage(error, 'Could not publish the review') })
      return false
    }
  }

  const deleteReview = async (id: string) => {
    try {
      await tourService.deleteReview(id)
      await reload()
      toast.success({ message: 'Review deleted' })
    } catch {
      toast.error({ message: 'Could not delete the review' })
    }
  }

  return {
    tourInfo, status, isLiked, itineraries, getTourInfoById, likeTour,
    formDate, formAdults, formChildren, formTransports, people, total, isBooking, isBooked, resetForm, registerToTour,
    canReview, addReview, deleteReview,
  }
})
