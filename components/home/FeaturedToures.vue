<template>
  <section class="page py-12 sm:py-16">
    <CarouselButtonRow title="Featured tours" subtitle="Six trips our guides would take their own friends on.">
      <NuxtLink to="/toures" class="link hidden h-11 shrink-0 items-center sm:flex">All tours</NuxtLink>
    </CarouselButtonRow>
    <div class="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
      <TourCard v-for="tour in tourStore.featuredTours" :key="tour.id" :tour-info="tour" />
    </div>
    <v-btn variant="outlined" block class="mt-5 sm:hidden" @click="router.push('/toures')">All tours</v-btn>
  </section>
</template>

<script setup lang="ts">
import { useTourStore } from '~/stores/TourStore'

const router = useRouter()
const tourStore = useTourStore()
onMounted(() => tourStore.getFeaturedTours())
</script>
