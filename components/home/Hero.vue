<template>
  <section class="relative isolate overflow-hidden bg-[#58864a]">
    <img :src="picture" alt="Yurts and horses by a mountain lake" fetchpriority="high"
      class="absolute inset-x-0 top-0 -z-10 h-[calc(100%-230px)] w-full object-cover object-[22%_100%] lg:h-[calc(100%-90px)] lg:object-bottom">
    <div class="page flex min-h-[800px] flex-col pb-5 pt-8 text-oxford sm:min-h-[860px] sm:pb-10 sm:pt-16 lg:min-h-[740px]">
      <h1 class="max-w-3xl text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
        Tours across Kazakhstan and Central Asia</h1>
      <p class="mt-4 max-w-xl text-base font-medium leading-relaxed sm:text-xl sm:leading-relaxed">
        Canyons, high lakes, blue domes and a cosmodrome. Small groups with local guides, from a three-hour walk to ten days on the road.</p>

      <form class="mt-auto rounded-3xl bg-card p-4 text-foreground shadow-xl sm:p-5" @submit.prevent="find">
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_auto] lg:items-end">
          <div class="relative sm:col-span-2 lg:col-span-1">
            <label class="label" for="hero-place">Where to</label>
            <input id="hero-place" v-model="place" class="field" autocomplete="off" placeholder="Charyn, Samarkand, a yurt"
              @input="suggest" @focus="focused = true" @blur="hideLater" @keydown.esc="focused = false">
            <div v-if="focused && place.trim() && found.length"
              class="absolute inset-x-0 bottom-full z-10 mb-2 rounded-2xl border bg-card p-2 shadow-xl">
              <SearchItem v-for="tour in found" :key="tour.id" :tour-info="tour" @mousedown.prevent @pick="router.push(`/toure/${tour.id}`)" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3 sm:col-span-2 lg:contents">
            <div class="min-w-0">
              <label class="label" for="hero-from">From</label>
              <input id="hero-from" v-model="from" type="date" :min="today" class="field px-3">
            </div>
            <div class="min-w-0">
              <label class="label" for="hero-to">Until</label>
              <input id="hero-to" v-model="to" type="date" :min="from || today" class="field px-3">
            </div>
          </div>
          <v-btn type="submit" color="primary" height="48" class="w-full sm:col-span-2 lg:col-span-1 lg:w-auto lg:px-8">Find tours</v-btn>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import tourService from '~/services/tour.service'
import type { TourInfo } from '~/types/tour'
import { debounce, toInputDate } from '~/utils/utils'

const picture = '/scenes/hero.svg'
const router = useRouter()

const place = ref('')
const from = ref('')
const to = ref('')
const today = toInputDate(new Date())
const focused = ref(false)
const found = ref<TourInfo[]>([])

const suggest = debounce(async () => {
  const text = place.value.trim()
  try {
    const tours = text ? await tourService.search(text) : []
    if (text === place.value.trim()) found.value = tours.slice(0, 3)
  } catch {
    found.value = []
  }
}, 250)

const hideLater = () => setTimeout(() => { focused.value = false }, 150)

const find = () => {
  const query: Record<string, string> = {}
  if (place.value.trim()) query.q = place.value.trim()
  if (from.value) query.from = from.value
  if (to.value) query.to = to.value
  router.push({ path: '/toures', query })
}
</script>
