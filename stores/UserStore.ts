import { defineStore } from 'pinia'
import { useToast } from '~/hooks/use-toast'
import authService from '~/services/auth.service'
import tourService from '~/services/tour.service'
import type { User } from '~/types/user'

export const useUserStore = defineStore('UserStore', () => {
  const { toast } = useToast()
  const router = useRouter()
  const user = ref<User | null>(null)

  const fetchUser = async () => {
    try {
      user.value = await authService.fetchUser()
    } catch {
      // nobody is signed in
      user.value = null
    }
  }

  // Sends to the login page and brings back after it
  const askToLogin = () => router.push({ path: '/login', query: { redirect: router.currentRoute.value.fullPath } })

  const requireUser = async () => {
    await fetchUser()
    if (!user.value) await router.replace({ path: '/login', query: { redirect: router.currentRoute.value.fullPath } })
    return !!user.value
  }

  const signOut = async () => {
    try {
      await authService.signOut()
      user.value = null
      toast.success({ message: 'Signed out successfully' })
      router.push('/')
    } catch {
      toast.error({ message: 'Could not sign out' })
    }
  }

  const isLiked = (tourInfoId: string) => !!user.value?.likes?.some(like => like.tourInfoId === tourInfoId)

  const likeTour = async (tourInfoId: string) => {
    if (!user.value) {
      toast.success({ message: 'Log in to save tours' })
      askToLogin()
      return
    }
    try {
      const message = await tourService.likeTour({ tourInfoId, userId: user.value.id })
      await fetchUser()
      toast.success({ message })
    } catch {
      toast.error({ message: 'Could not change your favourites' })
    }
  }

  return { user, fetchUser, requireUser, askToLogin, signOut, isLiked, likeTour }
})
