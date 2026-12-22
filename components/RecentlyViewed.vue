<template>
  <section v-if="recentlyViewed.length">
    <CarouselButtonRow title="Recently viewed" :move-callbacks="[() => scrollRow(row, -1), () => scrollRow(row, 1)]" />
    <div ref="row" class="row-scroll -mx-4 mt-6 gap-4 px-4 sm:mx-0 sm:px-0">
      <NuxtLink v-for="item in recentlyViewed" :key="item.id" :to="`/toure/${item.id}`" class="group block w-[250px] shrink-0 snap-start sm:w-[280px]">
        <span class="block aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
          <img v-if="item.images?.[0]" :src="item.images[0].imageUrl" alt="" loading="lazy" class="h-full w-full object-cover">
        </span>
        <span class="mt-3 block font-medium leading-snug group-hover:text-ink">{{ item.title }}</span>
        <span class="mt-0.5 block text-sm text-muted-foreground">{{ item.location }}, {{ formatPrice(item.price) }}</span>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { TourInfo } from '~/types/tour'
import { formatPrice, getRecentlyViewed, scrollRow } from '~/utils/utils'

const props = defineProps<{ exclude?: string }>()

const row = ref<HTMLElement | null>(null)
const recentlyViewed = ref<TourInfo[]>([])

onMounted(() => { recentlyViewed.value = getRecentlyViewed().filter(tour => tour.id !== props.exclude) })
</script>
