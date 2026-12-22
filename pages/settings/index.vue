<template>
  <main class="page py-8 sm:py-12">
    <h1 class="h1">Settings</h1>
    <div v-if="userStore.user" class="mt-6 grid gap-6 sm:mt-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
      <div role="tablist" class="flex gap-2 self-start md:flex-col">
        <button v-for="item in tabs" :key="item.value" type="button" role="tab" :aria-selected="settingStore.tab === item.value"
          class="flex h-12 flex-1 items-center justify-center gap-3 rounded-xl px-4 font-medium transition-colors md:flex-none md:justify-start"
          :class="settingStore.tab === item.value ? 'bg-muted' : 'text-muted-foreground hover:text-foreground'" @click="settingStore.tab = item.value">
          <v-icon size="20">{{ item.icon }}</v-icon>{{ item.label }}</button>
      </div>
      <SettingsAccount v-if="settingStore.tab === 'account'" />
      <SettingsTheme v-else />
    </div>
  </main>
</template>

<script setup lang="ts">
import { useSettingStore } from '~/stores/SettingStore'
import { useUserStore } from '~/stores/UserStore'

useHead({ title: 'Settings | Touri' })

const settingStore = useSettingStore()
const userStore = useUserStore()

const tabs = [
  { value: 'account', label: 'Account', icon: 'mdi-account-outline' },
  { value: 'theme', label: 'Theme', icon: 'mdi-theme-light-dark' },
]

onMounted(async () => {
  if (await userStore.requireUser()) settingStore.setBasicValues()
})
</script>
