<template>
  <div v-if="demo" class="mb-6 border-b pb-6">
    <v-btn color="primary" block height="52" :loading="isLoading" @click="enter">Enter the demo</v-btn>
    <p class="mt-3 text-center text-sm text-muted-foreground">A ready account with bookings and favourites. No email needed.</p>
  </div>
</template>

<script setup lang="ts">
import authService from '~/services/auth.service'
import { useToast } from '~/hooks/use-toast'
import { useUserStore } from '~/stores/UserStore'
import { redirectTarget } from '~/utils/utils'

const { demo } = useRuntimeConfig().public
const router = useRouter()
const route = useRoute()
const { toast } = useToast()
const userStore = useUserStore()
const isLoading = ref(false)

const enter = async () => {
  isLoading.value = true
  try {
    const { DEMO_USER, passwords, state } = await import('~/demo/db')
    // The visitor may have changed the email or the password in settings
    const user = state.users.find(item => item.id === DEMO_USER.id)!
    await authService.login({ email: user.email, password: passwords.get(user.id) ?? DEMO_USER.password })
    await userStore.fetchUser()
    toast.success({ message: `Welcome, ${userStore.user?.name}` })
    router.push(redirectTarget(route.query.redirect))
  } finally {
    isLoading.value = false
  }
}
</script>
