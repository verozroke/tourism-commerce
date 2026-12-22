<template>
  <main class="page py-5 sm:py-8">
    <div v-if="store.status === 'missing'" class="py-20 text-center">
      <h1 class="h1">This tour is not here</h1>
      <p class="mt-2 text-muted-foreground">It may have ended, or the link is broken.</p>
      <v-btn class="mt-6" color="primary" @click="router.push('/toures')">All tours</v-btn>
    </div>

    <div v-else-if="!store.tourInfo" class="animate-pulse">
      <div class="aspect-[4/3] rounded-3xl bg-muted sm:aspect-[2/1]" />
      <div class="mt-6 h-9 w-2/3 rounded-lg bg-muted" />
    </div>

    <template v-else>
      <ToureCarousel :carousel-items="store.tourInfo.images" />
      <div class="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <div class="min-w-0">
          <ToureInfo />
          <ToureTabs class="mt-6" />
        </div>
        <div id="booking" class="scroll-mt-24">
          <ToureForm class="lg:sticky lg:top-28" />
        </div>
      </div>
      <RecentlyViewed class="mt-14" :exclude="store.tourInfo.id" />
      <div class="fixed inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 border-t bg-background px-4 py-3 lg:hidden">
        <span class="leading-tight"><span class="text-xl font-semibold">{{ formatPrice(store.tourInfo.price) }}</span>
          <span class="block text-sm text-muted-foreground">per person</span></span>
        <v-btn color="primary" height="48" class="px-8" @click="toBooking">Book</v-btn>
      </div>
    </template>
  </main>
</template>

<script lang="ts" setup>
import { useTourDetailStore } from '~/stores/TourDetailStore'
import { useUserStore } from '~/stores/UserStore'
import { formatPrice } from '~/utils/utils'

const route = useRoute()
const router = useRouter()
const store = useTourDetailStore()
const userStore = useUserStore()

useHead({ title: computed(() => `${store.tourInfo?.title ?? 'Tour'} | Touri`) })

const toBooking = () => document.getElementById('booking')?.scrollIntoView()

onMounted(async () => {
  await userStore.fetchUser()
  await store.getTourInfoById(route.params.id as string)
})
</script>
