<template>
  <button type="button" :aria-pressed="active"
    class="flex h-14 shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl border px-4 text-sm font-medium transition-colors lg:justify-center"
    :class="active ? 'border-seagreen bg-seagreen text-oxford' : 'bg-card hover:border-seagreen'" @click="toggle">
    <img :src="icon" class="h-6 w-6 object-contain" :class="active ? 'brightness-0' : ''" alt="">
    {{ text }}
  </button>
</template>

<script setup lang="ts">
import { useTourStore } from '~/stores/TourStore'
import type { SpecialOption } from '~/types/tour'

const props = defineProps<{ icon?: string; text: string; value: SpecialOption }>()

const tourStore = useTourStore()
const active = computed(() => tourStore.specials.includes(props.value))

const toggle = () => {
  tourStore.specials = active.value ? tourStore.specials.filter(item => item !== props.value) : [...tourStore.specials, props.value]
  tourStore.getTourInfos()
}
</script>
