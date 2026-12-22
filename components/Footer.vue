<template>
  <footer class="mt-8 border-t bg-muted">
    <div class="page grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
      <div>
        <div class="flex items-center gap-2.5">
          <img :src="logo" class="h-8 w-8" alt="">
          <span class="text-xl font-semibold tracking-tight">Touri</span>
        </div>
        <p class="mt-3 max-w-sm leading-relaxed text-muted-foreground">Small group tours across Kazakhstan and Central Asia. Our office is in Almaty.</p>
      </div>
      <nav v-for="group in groups" :key="group.title" :aria-label="group.title">
        <h2 class="font-semibold">{{ group.title }}</h2>
        <NuxtLink v-for="link in group.links" :key="link.label" :to="link.to"
          class="flex min-h-[44px] items-center text-muted-foreground transition-colors hover:text-foreground">{{ link.label }}</NuxtLink>
      </nav>
    </div>
    <div class="page flex flex-col gap-3 border-t py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <span>© {{ year }} Touri</span>
      <span v-if="demo" class="flex flex-wrap items-center gap-x-3">
        Demo: tours, people and reviews are samples, nothing leaves this browser.
        <button type="button" class="link min-h-[44px]" @click="reset">Reset data</button>
      </span>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useToast } from '~/hooks/use-toast'
import demoService from '~/services/demo.service'
import { useUserStore } from '~/stores/UserStore'

const logo = '/logo.png'
const year = new Date().getFullYear()
const { demo } = useRuntimeConfig().public

const search = (label: string, q: string) => ({ label, to: { path: '/toures', query: { q } } })
const groups = [
  { title: 'Places', links: [search('Almaty and Ile-Alatau', 'almaty'), search('Mangystau', 'mangystau'), search('Kyrgyzstan', 'kyrgyzstan'), search('Uzbekistan', 'uzbekistan')] },
  {
    title: 'Help', links: [
      { label: 'All tours', to: '/toures' },
      { label: 'My tours', to: '/my-toures' },
      { label: 'Before you book', to: { path: '/', hash: '#faq' } },
      { label: 'Write to us', to: { path: '/', hash: '#contact' } },
    ],
  },
]

const { toast } = useToast()
const userStore = useUserStore()
const router = useRouter()

const reset = async () => {
  const message = await demoService.reset()
  await userStore.fetchUser()
  await router.push('/')
  toast.success({ message })
}
</script>
