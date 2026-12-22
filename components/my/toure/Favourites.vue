<template>
  <section>
    <h2 class="text-xl font-semibold sm:text-2xl">Favourites ({{ tours.length }})</h2>
    <div class="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <TourCard v-for="tour in tours" :key="tour.id" :tour-info="tour" />
    </div>
    <p v-if="!tours.length" class="text-muted-foreground">Press the heart on a tour to keep it here.</p>
  </section>
</template>

<script setup lang="ts">
import { useMyToureStore } from '~/stores/MyToureStore'
import { useUserStore } from '~/stores/UserStore'

const store = useMyToureStore()
const userStore = useUserStore()
// A tour leaves the list as soon as its heart is switched off
const tours = computed(() => store.favourites.filter(tour => userStore.isLiked(tour.id)))
</script>
