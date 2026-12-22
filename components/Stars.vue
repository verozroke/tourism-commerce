<template>
  <span class="inline-flex items-center gap-1.5 text-sm" :aria-label="`Rated ${rate} out of 5, ${plural(rateAmount, 'rating')}`">
    <v-icon size="18" class="text-yellowred">mdi-star</v-icon>
    <span class="font-semibold">{{ rate.toFixed(1) }}</span>
    <span class="text-muted-foreground">({{ plural(rateAmount, 'rating') }})</span>
  </span>
</template>

<script setup lang="ts">
import { plural } from '~/utils/utils'
defineProps<{ rate: number; rateAmount: number }>()
</script>
