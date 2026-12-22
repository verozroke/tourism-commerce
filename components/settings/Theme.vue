<template>
  <section class="panel flex items-center justify-between gap-6 p-5 sm:p-6">
    <div>
      <h2 class="text-lg font-semibold">Dark mode</h2>
      <p class="mt-1 text-muted-foreground">Saved in this browser.</p>
    </div>
    <v-switch v-model="settingStore.darkMode" class="shrink-0 grow-0" hide-details inset color="primary" aria-label="Dark mode" />
  </section>
</template>

<script setup lang="ts">
import { useSettingStore } from '~/stores/SettingStore'
const settingStore = useSettingStore()
</script>
