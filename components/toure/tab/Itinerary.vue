<template>
  <ol class="flex flex-col">
    <li v-for="(item, i) in store.itineraries" :key="item.id" class="relative flex gap-4 pb-8 last:pb-0">
      <span v-if="i < store.itineraries.length - 1" class="absolute bottom-0 left-[17px] top-10 w-px bg-border" />
      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-seagreen font-semibold text-oxford">{{ item.dayNumber }}</span>
      <div class="min-w-0 pt-1">
        <h3 class="font-semibold">Day {{ item.dayNumber }}</h3>
        <p class="mt-1 whitespace-pre-line leading-relaxed">{{ item.text }}</p>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { useTourDetailStore } from '~/stores/TourDetailStore'
const store = useTourDetailStore()
</script>
