<template>
  <form class="flex w-full max-w-md flex-col gap-3 sm:flex-row" novalidate @submit.prevent="onSubmit">
    <input v-model="emailInput" :disabled="isLoading" type="email" autocomplete="email" class="field sm:flex-1"
      placeholder="you@example.com" aria-label="Your email">
    <v-btn type="submit" color="primary" height="48" :loading="isLoading">{{ label ?? 'Subscribe' }}</v-btn>
  </form>
</template>

<script setup lang="ts">
import { useToast } from '~/hooks/use-toast'
import emailService from '~/services/email.service'
import { errorMessage, isEmail } from '~/utils/utils'

defineProps<{ label?: string }>()

const emailInput = ref<string>('')
const isLoading = ref<boolean>(false)
const { toast } = useToast()

const onSubmit = async () => {
  const email = emailInput.value.trim()
  if (!isEmail(email)) {
    toast.error({ message: 'Check the email address' })
    return
  }
  try {
    isLoading.value = true
    const { message } = await emailService.sendEmail({ email })
    emailInput.value = ''
    toast.success({ message })
  } catch (error) {
    const message = errorMessage(error, 'Could not save your email')
    toast.error({ message: message === 'Email already exist' ? 'This email is already on the list' : message })
  } finally {
    isLoading.value = false
  }
}
</script>
