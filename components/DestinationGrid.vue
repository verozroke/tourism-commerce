<template>
  <div class="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
    <DestinationCard v-for="card in tourStore.destinationCards" :key="card.id" :card="card" />
  </div>
</template>

<script setup lang="ts">
import { useTourStore } from '~/stores/TourStore'

const tourStore = useTourStore()
onMounted(() => tourStore.getTopDestinations())
</script>
