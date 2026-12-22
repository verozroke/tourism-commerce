<template>
  <section class="page py-12 sm:py-16">
    <div class="grid overflow-hidden rounded-3xl bg-seagreen text-oxford md:grid-cols-2">
      <div class="flex flex-col items-start justify-center p-6 sm:p-10 lg:p-14">
        <h2 class="h2">No time to travel? Join online</h2>
        <p class="mt-3 max-w-md leading-relaxed sm:text-lg">A retired launch engineer walks you around the pad in Baikonur live on video and
          answers questions. Fifty minutes, one ticket per screen.</p>
        <v-btn color="#1D293F" class="mt-6 text-white" @click="router.push({ path: '/toures', query: { tag: 'Online tours' } })">
          See online tours</v-btn>
      </div>
      <img :src="picture" alt="Rocket launch at night" loading="lazy" class="h-56 w-full object-cover md:h-full md:min-h-[360px]">
    </div>
  </section>
</template>

<script setup lang="ts">
const router = useRouter()
const picture = '/scenes/baikonur-night-1.svg'
</script>
