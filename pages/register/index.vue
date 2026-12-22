<template>
  <main class="page flex min-h-[calc(100vh-80px)] flex-col items-center py-6 sm:justify-center sm:py-12">
    <div class="w-full max-w-[420px]">
      <HomeButton />
      <div class="mt-2 rounded-3xl border bg-card p-5 sm:p-8">
        <h1 class="h1">Sign up</h1>
        <p class="mb-6 mt-2 text-muted-foreground">Save tours and see your bookings. Already with us?
          <NuxtLink :to="{ path: '/login', query: route.query }" class="link inline-flex min-h-[44px] items-center">Sign in</NuxtLink>
        </p>
        <AuthDemoButton />
        <AuthRegisterForm />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useUserStore } from '~/stores/UserStore'
import { redirectTarget } from '~/utils/utils'

useHead({ title: 'Sign up | Touri' })

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

onMounted(async () => {
  await userStore.fetchUser()
  if (userStore.user) router.replace(redirectTarget(route.query.redirect))
})
</script>
