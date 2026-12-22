import { useToastStore } from '~/stores/ToastStore'

export type ToastOptions = {
  message: string
  timeout?: number
}

export const useToast = () => {
  const toastStore = useToastStore()

  const toast = {
    error({ message, timeout }: ToastOptions) {
      toastStore.openSnackbar(message, timeout, 'error')
    },
    success({ message, timeout }: ToastOptions) {
      toastStore.openSnackbar(message, timeout, 'primary')
    },
  }

  return { toast }
}
