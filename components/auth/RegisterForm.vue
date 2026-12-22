<template>
  <v-form ref="form" class="flex flex-col gap-2" @submit.prevent="onSubmit">
    <v-text-field v-model="email" :rules="emailRules" label="Email" type="email" autocomplete="email" />
    <v-text-field v-model="name" :rules="nameRules" label="Name" autocomplete="name" />
    <v-text-field v-model="password" :rules="passwordRules" label="Password" type="password" autocomplete="new-password" />
    <v-btn type="submit" :loading="isLoading" height="48" :color="demo ? undefined : 'primary'" :variant="demo ? 'outlined' : 'flat'" block class="mt-1">Sign up</v-btn>
  </v-form>
</template>

<script setup lang="ts">
import { useToast } from '~/hooks/use-toast'
import authService from '~/services/auth.service'
import { useUserStore } from '~/stores/UserStore'
import { errorMessage, isEmail, redirectTarget } from '~/utils/utils'

const { demo } = useRuntimeConfig().public
const { toast } = useToast()
const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const form = ref<any>(null)
const isLoading = ref(false)

const email = ref('')
const name = ref('')
const password = ref('')

const emailRules = [(v: string) => !!v || 'Enter your email', (v: string) => isEmail(v) || 'This does not look like an email']
const nameRules = [(v: string) => !!v?.trim() || 'Enter your name']
const passwordRules = [
  (v: string) => !!v || 'Enter a password',
  (v: string) => (v?.length >= 8 && v.length <= 20) || 'From 8 to 20 characters',
]

const onSubmit = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return
  try {
    isLoading.value = true
    await authService.register({ email: email.value.trim(), name: name.value.trim(), password: password.value })
    // straight into the account, without typing the same password twice
    await authService.login({ email: email.value.trim(), password: password.value })
    await userStore.fetchUser()
    toast.success({ message: `Welcome, ${userStore.user?.name}` })
    router.push(redirectTarget(route.query.redirect))
  } catch (error) {
    toast.error({ message: errorMessage(error, 'Something went wrong') })
  } finally {
    isLoading.value = false
  }
}
</script>
