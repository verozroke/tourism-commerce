import { defineStore } from 'pinia'
import { useUserStore } from './UserStore'
import { useToast } from '~/hooks/use-toast'
import userService from '~/services/user.service'
import { errorMessage } from '~/utils/utils'

export type ChangeAvatarValidator = { avatarUrl: string }
export type ChangeNameValidator = { name: string }
export type ChangeEmailValidator = { email: string }
export type ChangePasswordValidator = { oldPassword: string; newPassword: string }

const THEME_KEY = 'touri-theme'

export const useSettingStore = defineStore('SettingStore', () => {
  const userStore = useUserStore()
  const { toast } = useToast()

  const tab = ref<string>('account')
  const imageUrlInput = ref<string>('')
  const nameInput = ref<string>('')
  const emailInput = ref<string>('')
  const oldPasswordInput = ref<string>('')
  const newPasswordInput = ref<string>('')
  const newPasswordRepeatInput = ref<string>('')
  const darkMode = ref<boolean>(false)

  const save = async (request: () => Promise<string>, fallback: string) => {
    try {
      const message = await request()
      await userStore.fetchUser()
      toast.success({ message })
      return true
    } catch (error) {
      toast.error({ message: errorMessage(error, fallback) })
      return false
    }
  }

  const saveImage = () =>
    save(() => userService.changeAvatar(userStore.user!.id, { avatarUrl: imageUrlInput.value }), 'Could not change your avatar')

  const saveUsername = () =>
    save(() => userService.changeName(userStore.user!.id, { name: nameInput.value }), 'Could not change your name')

  const saveEmail = () =>
    save(() => userService.changeEmail(userStore.user!.id, { email: emailInput.value }), 'Could not change your email')

  const savePassword = async () => {
    if (newPasswordRepeatInput.value !== newPasswordInput.value) {
      toast.error({ message: 'New passwords do not match' })
      return false
    }
    return save(
      () => userService.changePassword(userStore.user!.id, { oldPassword: oldPasswordInput.value, newPassword: newPasswordInput.value }),
      'Could not change your password',
    )
  }

  const setBasicValues = () => {
    imageUrlInput.value = userStore.user?.avatarUrl ?? ''
    nameInput.value = userStore.user?.name ?? ''
    emailInput.value = userStore.user?.email ?? ''
  }

  const loadTheme = () => {
    try { darkMode.value = localStorage.getItem(THEME_KEY) === 'dark' } catch { /* private mode */ }
  }
  const saveTheme = () => {
    try { localStorage.setItem(THEME_KEY, darkMode.value ? 'dark' : 'light') } catch { /* private mode */ }
  }

  return {
    tab, imageUrlInput, nameInput, emailInput, oldPasswordInput, newPasswordInput, newPasswordRepeatInput, darkMode,
    saveImage, saveUsername, saveEmail, savePassword, setBasicValues, loadTheme, saveTheme,
  }
})
