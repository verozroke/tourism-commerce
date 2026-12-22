<template>
  <div v-if="items.length">
    <v-carousel v-model="current" hide-delimiters :show-arrows="items.length > 1" height="auto"
      class="tour-carousel overflow-hidden rounded-3xl">
      <v-carousel-item v-for="(item, i) in items" :key="item.id" :value="i">
        <img :src="item.imageUrl" :alt="item.alt" class="aspect-[4/3] w-full object-cover sm:aspect-[2/1]">
      </v-carousel-item>
      <template #prev="{ props: arrow }">
        <v-btn icon="mdi-chevron-left" size="default" color="white" class="text-oxford" aria-label="Previous picture" @click="arrow.onClick" />
      </template>
      <template #next="{ props: arrow }">
        <v-btn icon="mdi-chevron-right" size="default" color="white" class="text-oxford" aria-label="Next picture" @click="arrow.onClick" />
      </template>
    </v-carousel>
    <div v-if="items.length > 1" class="mt-3 grid grid-cols-4 gap-2 sm:flex sm:gap-3">
      <button v-for="(item, i) in items" :key="item.id" type="button" :aria-label="`Picture ${i + 1}`" :aria-current="i === current"
        class="aspect-[16/10] overflow-hidden rounded-xl sm:w-32" :class="i === current ? 'ring-2 ring-seagreen ring-offset-2 ring-offset-background' : 'opacity-75 hover:opacity-100'"
        @click="current = i">
        <img :src="item.imageUrl" alt="" class="h-full w-full object-cover">
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Image } from '~/types/tour'

const props = defineProps<{ carouselItems?: Image[] }>()

const items = computed(() => props.carouselItems ?? [])
const current = ref(0)
</script>

<style>
.tour-carousel .v-responsive, .tour-carousel .v-img { height: auto; }
.tour-carousel .v-img__img, .tour-carousel .v-responsive__sizer { display: none; }
.tour-carousel .v-window__controls { padding: 0 12px; }
</style>
