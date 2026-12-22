<template>
  <header class="sticky top-0 z-20 border-b bg-background">
    <div class="page flex h-16 items-center gap-2 lg:h-20 lg:gap-8">
      <NuxtLink to="/" class="mr-auto flex h-11 items-center gap-2.5 lg:mr-0" aria-label="Touri, home">
        <img :src="logo" class="h-8 w-8 lg:h-9 lg:w-9" alt="">
        <span class="text-xl font-semibold tracking-tight lg:text-2xl">Touri</span>
      </NuxtLink>
      <nav class="mr-auto hidden items-center gap-1 lg:flex">
        <NuxtLink v-for="link in links" :key="link.label" :to="link.to"
          class="flex h-11 items-center rounded-lg px-4 font-medium transition-colors hover:text-ink">{{ link.label }}</NuxtLink>
      </nav>
      <v-btn variant="text" icon="mdi-magnify" size="default" aria-label="Search tours" @click="searchStore.dialog = true" />
      <template v-if="!userStore.user">
        <v-btn class="hidden lg:inline-grid" variant="text" @click="router.push('/login')">Log in</v-btn>
        <v-btn class="hidden sm:inline-grid" color="primary" @click="router.push('/register')">Sign up</v-btn>
      </template>
      <UserAvatar v-else />
      <v-btn class="-mr-2 lg:hidden" variant="text" size="default" :icon="menu ? 'mdi-close' : 'mdi-menu'"
        :aria-label="menu ? 'Close menu' : 'Open menu'" :aria-expanded="menu" @click="menu = !menu" />
    </div>
    <nav v-if="menu" class="border-t bg-background lg:hidden">
      <div class="page flex flex-col py-3">
        <NuxtLink v-for="link in links" :key="link.label" :to="link.to" class="flex h-12 items-center text-lg font-medium"
          @click="menu = false">{{ link.label }}</NuxtLink>
        <NuxtLink v-if="userStore.user" to="/my-toures" class="flex h-12 items-center text-lg font-medium" @click="menu = false">
          My tours</NuxtLink>
        <div v-else class="mt-3 grid grid-cols-2 gap-3 pb-2">
          <v-btn variant="outlined" @click="go('/login')">Log in</v-btn>
          <v-btn color="primary" @click="go('/register')">Sign up</v-btn>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useUserStore } from '~/stores/UserStore'
import { useSearchStore } from '~/stores/SearchStore'

const logo = '/logo.png'
const links = [
  { label: 'Home', to: '/' },
  { label: 'Tours', to: '/toures' },
  { label: 'Specials', to: { path: '/toures', query: { special: 'Touri specials' } } },
  { label: 'FAQ', to: { path: '/', hash: '#faq' } },
]

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const searchStore = useSearchStore()
const menu = ref(false)

const go = (path: string) => {
  menu.value = false
  router.push(path)
}

watch(() => route.fullPath, () => { menu.value = false })
</script>
