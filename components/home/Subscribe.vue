<template>
  <section class="page grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14">
    <div class="grid h-[260px] grid-cols-2 grid-rows-2 gap-3 sm:h-[400px] sm:gap-4">
      <img v-for="(picture, i) in pictures" :key="picture" :src="picture" alt="" loading="lazy"
        class="h-full min-h-0 w-full rounded-2xl object-cover sm:rounded-3xl" :class="i === 0 ? 'row-span-2' : ''">
    </div>
    <div>
      <h2 class="h2">New dates and lower prices, once a month</h2>
      <p class="mt-3 max-w-md leading-relaxed text-muted-foreground sm:text-lg">One letter with tours that open next month and the last free
        seats. Leave your email and unsubscribe whenever you like.</p>
      <SubscribeForm class="mt-6" />
    </div>
  </section>
</template>

<script setup lang="ts">
const pictures = ['/scenes/kolsai-golden-2.svg', '/scenes/dunes-dawn-1.svg', '/scenes/turkistan-dusk-2.svg']
</script>
