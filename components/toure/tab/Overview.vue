<template>
  <div v-if="tour">
    <p class="leading-relaxed sm:text-lg sm:leading-relaxed">{{ tour.description }}</p>
    <dl class="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
      <div v-for="fact in facts" :key="fact.label" class="flex gap-3">
        <v-icon size="24" class="mt-0.5 text-seagreen">{{ fact.icon }}</v-icon>
        <div class="min-w-0">
          <dt class="text-sm text-muted-foreground">{{ fact.label }}</dt>
          <dd class="font-medium leading-snug">{{ fact.value }}</dd>
        </div>
      </div>
    </dl>
  </div>
</template>

<script setup lang="ts">
import { ageOptions, durationOptions, labelOf } from '~/constants/constants'
import { useTourDetailStore } from '~/stores/TourDetailStore'
import { formatDate } from '~/utils/utils'

const store = useTourDetailStore()
const tour = computed(() => store.tourInfo)

const facts = computed(() => tour.value ? [
  { label: 'Next start', value: formatDate(tour.value.date), icon: 'mdi-calendar-blank-outline' },
  { label: 'Duration', value: labelOf(durationOptions, tour.value.duration?.name) || 'Ask the guide', icon: 'mdi-clock-outline' },
  { label: 'Activity', value: tour.value.activity, icon: 'mdi-hiking' },
  { label: 'Physical level', value: tour.value.physical, icon: 'mdi-speedometer' },
  { label: 'Group size', value: `Up to ${tour.value.groupSize}`, icon: 'mdi-account-multiple-outline' },
  { label: 'Age', value: labelOf(ageOptions, tour.value.ageGroup?.name) || 'Any', icon: 'mdi-human-male-child' },
  { label: 'Season', value: tour.value.season, icon: 'mdi-weather-partly-cloudy' },
] : [])
</script>
