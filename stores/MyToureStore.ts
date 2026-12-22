import { defineStore } from 'pinia'
import { useToast } from '~/hooks/use-toast'
import tourService from '~/services/tour.service'
import type { RegisteredTour, TourInfo } from '~/types/tour'
import { useUserStore } from './UserStore'

export type Booking = RegisteredTour & { tour: TourInfo }

export const useMyToureStore = defineStore('MyToureStore', () => {
  const { toast } = useToast()
  const userStore = useUserStore()

  const loading = ref(true)
  const favourites = ref<TourInfo[]>([])
  const pendings = ref<TourInfo[]>([])
  const closeds = ref<TourInfo[]>([])

  // The server returns tours, the date and the number of travellers are in the bookings of the user
  const withBookings = (tours: TourInfo[], status: RegisteredTour['status']) =>
    (userStore.user?.registeredTours ?? [])
      .filter(booking => booking.status === status)
      .flatMap(booking => {
        const tour = tours.find(item => item.id === booking.tourInfoId)
        return tour ? [{ ...booking, tour }] : []
      })
      .sort((a, b) => +new Date(a.date) - +new Date(b.date))
  const pendingBookings = computed<Booking[]>(() => withBookings(pendings.value, 'pending'))
  const closedBookings = computed<Booking[]>(() => withBookings(closeds.value, 'closed').reverse())

  const getFavorites = async () => {
    try {
      favourites.value = await tourService.getFavourites(userStore.user!.id)
    } catch {
      toast.error({ message: 'Could not get your favourite tours' })
    }
  }

  const getPendings = async () => {
    try {
      pendings.value = await tourService.getPendings(userStore.user!.id)
    } catch {
      toast.error({ message: 'Could not get your upcoming tours' })
    }
  }

  const getCloseds = async () => {
    try {
      closeds.value = await tourService.getCloseds(userStore.user!.id)
    } catch {
      toast.error({ message: 'Could not get your completed tours' })
    }
  }

  const getAll = async () => {
    loading.value = true
    await Promise.all([getFavorites(), getPendings(), getCloseds()])
    loading.value = false
  }

  const cancelBooking = async (id: string) => {
    try {
      await tourService.cancelRegistration(id)
      await userStore.fetchUser()
      await getPendings()
      toast.success({ message: 'Booking cancelled' })
    } catch {
      toast.error({ message: 'Could not cancel the booking' })
    }
  }

  return { loading, favourites, pendingBookings, closedBookings, getAll, getFavorites, cancelBooking }
})
