<template>
  <v-app>
    <ToastProvider />
    <SearchProvider />
    <Navbar />
    <div class="flex-1">
      <NuxtPage />
    </div>
    <!-- on a tour page the booking bar covers the bottom of a phone screen -->
    <Footer v-if="!isAuthPage" :class="route.path.startsWith('/toure/') ? 'pb-20 lg:pb-0' : ''" />
  </v-app>
</template>

<script lang="ts" setup>
import { useTheme } from 'vuetify'
import ToastProvider from './providers/ToastProvider.vue'
import SearchProvider from './providers/SearchProvider.vue'
import { useSettingStore } from '~/stores/SettingStore'
import { useUserStore } from '~/stores/UserStore'

const route = useRoute()
const theme = useTheme()
const settingStore = useSettingStore()
const userStore = useUserStore()

const isAuthPage = computed(() => ['/login', '/register'].includes(route.path))

onMounted(() => {
  settingStore.loadTheme()
  watch(() => settingStore.darkMode, dark => {
    theme.global.name.value = dark ? 'dark' : 'light'
    document.documentElement.classList.toggle('dark', dark)
    settingStore.saveTheme()
  }, { immediate: true })

  userStore.fetchUser()
})
</script>
