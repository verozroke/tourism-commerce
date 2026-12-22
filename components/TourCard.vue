<template>
  <article class="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border bg-card transition-shadow hover:shadow-lg">
    <div class="aspect-[16/10] w-full overflow-hidden bg-muted">
      <img v-if="picture" :src="picture.imageUrl" :alt="picture.alt" loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]">
    </div>
    <LikeButton :tour-id="tourInfo.id" class="absolute right-3 top-3 z-10" />
    <div class="flex flex-1 flex-col p-5">
      <h3 class="text-lg font-semibold leading-snug tracking-tight">
        <NuxtLink :to="`/toure/${tourInfo.id}`" class="after:absolute after:inset-0">{{ tourInfo.title }}</NuxtLink>
      </h3>
      <p class="mt-1 text-sm text-muted-foreground">{{ tourInfo.location }}</p>
      <ul class="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
        <li v-if="tourInfo.duration" class="flex items-center gap-2">
          <v-icon size="18" class="text-seagreen">mdi-clock-outline</v-icon>{{ labelOf(durationOptions, tourInfo.duration.name) }}
        </li>
        <li class="flex items-center gap-2">
          <v-icon size="18" class="text-seagreen">mdi-calendar-blank-outline</v-icon>Next start {{ formatDate(tourInfo.date) }}
        </li>
        <li v-if="hasFreeCancellation" class="flex items-center gap-2">
          <v-icon size="18" class="text-seagreen">mdi-check</v-icon>Free cancellation
        </li>
      </ul>
      <div class="mt-auto flex items-end justify-between gap-3 pt-5">
        <div class="leading-tight">
          <span class="block text-sm text-muted-foreground">from</span>
          <span class="text-2xl font-semibold tracking-tight">{{ formatPrice(tourInfo.price) }}</span>
        </div>
        <Stars :rate="tourInfo.rate" :rate-amount="tourInfo.rateAmount" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { TourInfo } from '~/types/tour'
import { durationOptions, labelOf } from '~/constants/constants'
import { formatDate, formatPrice } from '~/utils/utils'

const props = defineProps<{ tourInfo: TourInfo }>()

const picture = computed(() => props.tourInfo.images?.[0])
const hasFreeCancellation = computed(() => props.tourInfo.specials?.some(special => special.name === 'Free Cancellations'))
</script>
