<template>
  <v-expansion-panels variant="accordion" flat>
    <v-expansion-panel v-for="item in store.tourInfo?.faqs ?? []" :key="item.id" class="border-b">
      <v-expansion-panel-title class="min-h-[60px] px-0 text-base font-medium">{{ item.question }}</v-expansion-panel-title>
      <v-expansion-panel-text class="faq-text leading-relaxed text-muted-foreground">{{ item.answer }}</v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>

<script setup lang="ts">
import { useTourDetailStore } from '~/stores/TourDetailStore'
const store = useTourDetailStore()
</script>

<style scoped>
.faq-text :deep(.v-expansion-panel-text__wrapper) { padding: 0 0 20px; }
</style>
