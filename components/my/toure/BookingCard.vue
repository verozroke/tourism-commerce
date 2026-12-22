<template>
  <article class="overflow-hidden rounded-3xl border bg-card sm:grid sm:grid-cols-[220px_1fr]">
    <NuxtLink :to="`/toure/${booking.tourInfoId}`" class="relative block aspect-[16/9] bg-muted sm:aspect-auto" tabindex="-1" aria-hidden="true">
      <img v-if="booking.tour.images?.[0]" :src="booking.tour.images[0].imageUrl" alt="" class="h-full w-full object-cover sm:absolute sm:inset-0">
    </NuxtLink>
    <div class="flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center">
      <div class="min-w-0 flex-1">
        <h3 class="text-lg font-semibold leading-snug">
          <NuxtLink :to="`/toure/${booking.tourInfoId}`" class="hover:text-ink">{{ booking.tour.title }}</NuxtLink>
        </h3>
        <p class="mt-1 text-muted-foreground">{{ formatDate(booking.date) }}</p>
        <p class="text-muted-foreground">{{ booking.travelers }}, {{ booking.transports.toLowerCase() }}</p>
      </div>
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Booking } from '~/stores/MyToureStore'
import { formatDate } from '~/utils/utils'
defineProps<{ booking: Booking }>()
</script>
