<template>
  <div class="flex flex-col gap-7">
    <div>
      <label class="label" :for="`${id}-q`">Place or name</label>
      <input :id="`${id}-q`" v-model="tourStore.search" class="field" placeholder="Charyn, Kyrgyzstan" autocomplete="off"
        @input="tourStore.getTourInfosWithDebounce()">
    </div>
    <div class="grid grid-cols-2 gap-3">
      <div class="min-w-0">
        <label class="label" :for="`${id}-from`">From</label>
        <input :id="`${id}-from`" v-model="tourStore.fromDate" type="date" class="field px-2.5 text-sm" @change="tourStore.getTourInfos()">
      </div>
      <div class="min-w-0">
        <label class="label" :for="`${id}-to`">Until</label>
        <input :id="`${id}-to`" v-model="tourStore.toDate" type="date" :min="tourStore.fromDate" class="field px-2.5 text-sm"
          @change="tourStore.getTourInfos()">
      </div>
    </div>
    <div>
      <div class="label">Price per person</div>
      <v-range-slider v-model="tourStore.priceSliderValue" class="mx-2" color="primary" :min="0" :max="tourStore.maxPrice" :step="10"
        hide-details @update:model-value="tourStore.getTourInfosWithDebounce()" />
      <div class="mt-2 flex items-center gap-2">
        <input :value="tourStore.priceSliderValue[0]" type="number" inputmode="numeric" min="0" class="field" aria-label="Lowest price"
          @change="setPrice(0, $event)">
        <span class="text-muted-foreground">to</span>
        <input :value="tourStore.priceSliderValue[1]" type="number" inputmode="numeric" class="field" aria-label="Highest price"
          @change="setPrice(1, $event)">
      </div>
    </div>
    <fieldset v-for="group in groups" :key="group.title">
      <legend class="label mb-1">{{ group.title }}</legend>
      <v-checkbox v-for="option in group.options" :key="option.value" v-model="tourStore[group.model]" :value="option.value"
        :label="option.label" hide-details density="comfortable" class="-ml-2" @update:model-value="tourStore.getTourInfos()" />
    </fieldset>
  </div>
</template>

<script setup lang="ts">
import { ageOptions, durationOptions, specialOptions, tagOptions } from '~/constants/constants'
import { useTourStore } from '~/stores/TourStore'

defineProps<{ id: string }>()

const tourStore = useTourStore()

const groups = [
  { title: 'Duration', model: 'durations', options: durationOptions },
  { title: 'Style', model: 'tags', options: tagOptions },
  { title: 'Age', model: 'ageGroups', options: ageOptions },
  { title: 'Offers', model: 'specials', options: specialOptions },
] as const

const setPrice = (index: 0 | 1, event: Event) => {
  const input = event.target as HTMLInputElement
  const [min, max] = tourStore.priceSliderValue
  const value = Math.round(Number(input.value) || 0)
  const next = index === 0 ? Math.min(Math.max(0, value), max) : Math.max(Math.min(tourStore.maxPrice, value), min)
  tourStore.priceSliderValue = index === 0 ? [next, max] : [min, next]
  input.value = String(next)
  tourStore.getTourInfos()
}
</script>
