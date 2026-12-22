<template>
  <article class="grid h-full overflow-hidden rounded-3xl border bg-card sm:grid-cols-[42%_1fr]">
    <img :src="tourGuide.imageUrl" :alt="`Portrait of ${tourGuide.fullname}`" loading="lazy"
      class="aspect-square w-full object-cover sm:aspect-auto sm:h-full">
    <div class="flex flex-col p-5 sm:p-8">
      <h3 class="text-xl font-semibold tracking-tight sm:text-2xl">{{ tourGuide.fullname }}</h3>
      <p class="mt-3 leading-relaxed">{{ tourGuide.about }}</p>
      <p class="mt-3 leading-relaxed text-muted-foreground">{{ tourGuide.journey }}</p>
      <div v-if="links.length" class="mt-auto flex flex-wrap gap-x-5 pt-5">
        <a v-for="link in links" :key="link.label" :href="link.href" target="_blank" rel="noopener" class="link flex h-11 items-center">{{ link.label }}</a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { TourGuide } from '~/types/client'

const props = defineProps<{ tourGuide: TourGuide }>()

const links = computed(() => [
  { label: 'Facebook', href: props.tourGuide.facebookLink },
  { label: 'Instagram', href: props.tourGuide.instagramLink },
  { label: 'Twitter', href: props.tourGuide.twitterLink },
].filter(link => link.href))
</script>
