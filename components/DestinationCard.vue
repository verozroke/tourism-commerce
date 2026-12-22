<template>
  <NuxtLink :to="`/toure/${card.id}`" :class="card.spanning"
    class="group relative block h-full overflow-hidden rounded-2xl bg-muted sm:rounded-3xl">
    <img :src="card.imageLink" alt="" loading="lazy"
      class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]">
    <span class="absolute inset-0 bg-gradient-to-t from-[#0c1626]/85 via-[#0c1626]/25 to-transparent" />
    <span class="absolute inset-x-0 bottom-0 block p-3.5 text-white sm:p-5">
      <span class="block text-sm font-semibold leading-snug sm:text-lg">{{ card.title }}</span>
      <span class="mt-1 block text-xs text-white/85 sm:text-sm">{{ card.category }}</span>
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { DestinationCard } from '~/types/client'
defineProps<{ card: DestinationCard }>()
</script>
