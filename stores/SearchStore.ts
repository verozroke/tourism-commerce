import { defineStore } from 'pinia'
import { useToast } from '~/hooks/use-toast'
import tourService from '~/services/tour.service'
import type { TourInfo } from '~/types/tour'
import { debounce } from '~/utils/utils'

export const useSearchStore = defineStore('SearchStore', () => {
  const { toast } = useToast()

  const dialog = ref(false)
  const searchedTourInfos = ref<TourInfo[]>([])
  const isLoading = ref<boolean>(false)
  const query = ref<string>('')
  // The words the current results belong to
  const searchedFor = ref<string>('')

  const search = debounce(async () => {
    const text = (query.value ?? '').trim()
    if (!text) {
      searchedTourInfos.value = []
      searchedFor.value = ''
      return
    }
    try {
      isLoading.value = true
      const results = await tourService.search(text)
      // an older answer must not replace a newer one
      if (text !== (query.value ?? '').trim()) return
      searchedTourInfos.value = results
      searchedFor.value = text
    } catch {
      toast.error({ message: 'Search does not work right now' })
    } finally {
      isLoading.value = false
    }
  }, 300)

  const getRandom = async () => {
    const tours = await tourService.getTopDestinations()
    return tours[Math.floor(Math.random() * tours.length)]
  }

  const clear = () => {
    query.value = ''
    searchedFor.value = ''
    searchedTourInfos.value = []
  }

  return { dialog, searchedTourInfos, searchedFor, isLoading, search, query, getRandom, clear }
})
