import { defineStore } from 'pinia'

export type ToastColor = 'primary' | 'error'

export const useToastStore = defineStore('ToastStore', () => {
  const snackbar = ref<boolean>(false)
  const color = ref<ToastColor>('primary')
  const message = ref<string>('')
  const timeout = ref<number>(3000)

  const openSnackbar = (messageValue: string, timeoutValue: number = 3000, colorValue: ToastColor) => {
    timeout.value = timeoutValue
    message.value = messageValue
    color.value = colorValue
    snackbar.value = true
  }

  return { snackbar, color, message, timeout, openSnackbar }
})
