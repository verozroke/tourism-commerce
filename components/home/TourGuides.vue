<template>
  <section class="page py-12 sm:py-16">
    <CarouselButtonRow title="Tour guides" subtitle="People who live near the places they show."
      :move-callbacks="[() => scrollRow(row, -1), () => scrollRow(row, 1)]" />
    <div ref="row" class="row-scroll -mx-4 mt-6 gap-4 px-4 sm:mx-0 sm:mt-8 sm:px-0">
      <div v-for="guide in tourStore.guides" :key="guide.id" class="w-[82%] shrink-0 snap-center sm:w-[640px] sm:snap-start">
        <TourGuideCard :tour-guide="guide" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useTourStore } from '~/stores/TourStore'
import { scrollRow } from '~/utils/utils'

const tourStore = useTourStore()
const row = ref<HTMLElement | null>(null)
onMounted(() => tourStore.getTourGuides())
</script>
