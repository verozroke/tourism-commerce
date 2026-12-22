<template>
  <div class="flex items-end justify-between gap-6">
    <div class="min-w-0 max-w-2xl">
      <h2 class="h2">{{ title }}</h2>
      <p v-if="subtitle" class="mt-2 text-muted-foreground sm:text-lg">{{ subtitle }}</p>
    </div>
    <div v-if="moveCallbacks" class="hidden shrink-0 gap-2 sm:flex">
      <v-btn variant="outlined" size="default" icon="mdi-chevron-left" aria-label="Previous" @click="moveCallbacks[0]()" />
      <v-btn variant="outlined" size="default" icon="mdi-chevron-right" aria-label="Next" @click="moveCallbacks[1]()" />
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  moveCallbacks?: [leftMove: () => void, rightMove: () => void]
  title: string
  subtitle?: string
}>()
</script>
