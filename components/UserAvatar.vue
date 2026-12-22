<template>
  <v-menu location="bottom end" offset="8">
    <template #activator="{ props: menu }">
      <button v-bind="menu" type="button" class="flex h-11 w-11 items-center justify-center rounded-full" aria-label="Account menu">
        <Avatar :name="userStore.user?.name" :src="userStore.user?.avatarUrl" class="h-10 w-10 text-sm" />
      </button>
    </template>
    <div class="w-64 overflow-hidden rounded-2xl border bg-card py-2 text-foreground shadow-lg">
      <div class="border-b px-4 pb-3 pt-2">
        <div class="truncate font-semibold">{{ userStore.user?.name }}</div>
        <div class="truncate text-sm text-muted-foreground">{{ userStore.user?.email }}</div>
      </div>
      <button v-for="item in items" :key="item.label" type="button"
        class="flex h-12 w-full items-center gap-3 px-4 text-left transition-colors hover:bg-muted" @click="item.action">
        <v-icon size="20">{{ item.icon }}</v-icon>{{ item.label }}
      </button>
    </div>
  </v-menu>
</template>

<script setup lang="ts">
import { useUserStore } from '~/stores/UserStore'

const router = useRouter()
const userStore = useUserStore()

const items = [
  { label: 'My tours', icon: 'mdi-map-legend', action: () => router.push('/my-toures') },
  { label: 'Settings', icon: 'mdi-cog-outline', action: () => router.push('/settings') },
  { label: 'Sign out', icon: 'mdi-logout', action: () => userStore.signOut() },
]
</script>
