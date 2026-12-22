<template>
  <main class="page py-8 sm:py-12">
    <h1 class="h1">My tours</h1>
    <div v-if="myToureStore.loading" class="mt-8 grid gap-4">
      <div v-for="i in 3" :key="i" class="h-40 animate-pulse rounded-3xl bg-muted" />
    </div>
    <div v-else class="mt-8 flex flex-col gap-12">
      <MyTourePending />
      <MyToureFavourites />
      <MyToureClosed />
    </div>
  </main>
</template>

<script setup lang="ts">
import { useMyToureStore } from '~/stores/MyToureStore'
import { useUserStore } from '~/stores/UserStore'

useHead({ title: 'My tours | Touri' })

const userStore = useUserStore()
const myToureStore = useMyToureStore()

onMounted(async () => {
  if (await userStore.requireUser()) await myToureStore.getAll()
})
</script>
