<template>
  <button type="button" class="flex w-full items-center gap-4 rounded-2xl p-2 text-left transition-colors hover:bg-muted"
    @click="$emit('pick')">
    <img v-if="picture" :src="picture" alt="" class="h-16 w-20 shrink-0 rounded-xl object-cover">
    <span class="min-w-0 flex-1">
      <span class="block font-medium leading-snug">{{ tourInfo.title }}</span>
      <span class="mt-0.5 block text-sm text-muted-foreground">{{ tourInfo.location }}</span>
    </span>
    <span class="shrink-0 font-semibold">{{ formatPrice(tourInfo.price) }}</span>
  </button>
</template>

<script setup lang="ts">
import type { TourInfo } from '~/types/tour'
import { formatPrice } from '~/utils/utils'

const props = defineProps<{ tourInfo: TourInfo }>()
defineEmits<{ pick: [] }>()

const picture = computed(() => props.tourInfo.images?.[0]?.imageUrl)
</script>
