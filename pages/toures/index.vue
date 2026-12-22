<template>
  <main class="page py-8 sm:py-12">
    <h1 class="h1">Tours</h1>

    <div class="row-scroll -mx-4 mt-6 gap-3 px-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5">
      <FilterMiniCard v-for="option in specialOptions" :key="option.value" :icon="option.icon" :text="option.label" :value="option.value"
        class="snap-start" />
    </div>

    <div class="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <aside class="panel hidden self-start p-6 lg:block">
        <TouresFilters id="side" />
      </aside>

      <div ref="results" class="min-w-0 scroll-mt-24">
        <div class="flex flex-wrap items-center gap-3">
          <p class="mr-auto w-full font-medium sm:w-auto" aria-live="polite">{{ counter }}</p>
          <v-btn class="lg:hidden" variant="outlined" prepend-icon="mdi-tune-variant" @click="drawer = true">
            Filters<span v-if="tourStore.activeFilters.length">&nbsp;({{ tourStore.activeFilters.length }})</span></v-btn>
          <label class="sr-only" for="sort">Sort by</label>
          <select id="sort" v-model="tourStore.sortBy" class="field h-11 w-auto min-w-0 flex-1 px-3 sm:w-[150px] sm:flex-none" @change="tourStore.getTourInfos()">
            <option v-for="option in sortOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
          </select>
          <v-btn variant="outlined" size="default" width="44" height="44" rounded="lg"
            :icon="tourStore.desc ? 'mdi-sort-descending' : 'mdi-sort-ascending'"
            :aria-label="tourStore.desc ? 'Highest first, change to lowest first' : 'Lowest first, change to highest first'" @click="flip" />
        </div>

        <div v-if="tourStore.activeFilters.length" class="mt-4 flex flex-wrap items-center gap-2">
          <button v-for="filter in tourStore.activeFilters" :key="filter.label" type="button"
            class="flex min-h-[44px] items-center gap-1.5 rounded-full bg-muted px-4 text-sm sm:min-h-[36px]"
            :aria-label="`Remove filter ${filter.label}`" @click="drop(filter.remove)">{{ filter.label }}<v-icon size="16">mdi-close</v-icon></button>
          <button type="button" class="link min-h-[44px] px-2 text-sm sm:min-h-[36px]" @click="drop(tourStore.resetFilters)">Clear all</button>
        </div>

        <div class="mt-6 grid gap-5 transition-opacity sm:grid-cols-2" :class="tourStore.tourInfosLoading && tourStore.tourInfos.length ? 'opacity-50' : ''">
          <TourCard v-for="tour in tourStore.tourInfos" :key="tour.id" :tour-info="tour" />
          <template v-if="tourStore.tourInfosLoading && !tourStore.tourInfos.length">
            <div v-for="i in 4" :key="i" class="h-[420px] animate-pulse rounded-3xl bg-muted" />
          </template>
        </div>

        <div v-if="!tourStore.tourInfosLoading && !tourStore.tourInfos.length" class="rounded-3xl border px-6 py-14 text-center">
          <h2 class="text-xl font-semibold">No tours like this yet</h2>
          <p class="mx-auto mt-2 max-w-sm text-muted-foreground">Try other dates or a wider price range.</p>
          <v-btn class="mt-5" color="primary" @click="drop(tourStore.resetFilters)">Show all tours</v-btn>
        </div>

        <PaginationArrows class="mt-8" @change="results?.scrollIntoView()" />
      </div>
    </div>

    <RecentlyViewed class="mt-14" />

    <v-dialog v-model="drawer" fullscreen transition="dialog-bottom-transition">
      <div class="flex h-full flex-col bg-background text-foreground">
        <div class="flex h-16 shrink-0 items-center justify-between border-b px-4">
          <h2 class="text-lg font-semibold">Filters</h2>
          <v-btn icon="mdi-close" variant="text" size="default" aria-label="Close filters" @click="drawer = false" />
        </div>
        <div class="min-h-0 flex-1 overflow-y-auto px-4 py-6">
          <TouresFilters id="drawer" />
        </div>
        <div class="grid shrink-0 grid-cols-2 gap-3 border-t p-4">
          <v-btn variant="outlined" height="48" @click="drop(tourStore.resetFilters)">Clear all</v-btn>
          <v-btn color="primary" height="48" @click="drawer = false">Show {{ plural(tourStore.resultsLength, 'tour') }}</v-btn>
        </div>
      </div>
    </v-dialog>
  </main>
</template>

<script setup lang="ts">
import { sortOptions, specialOptions } from '~/constants/constants'
import { useTourStore } from '~/stores/TourStore'
import { plural } from '~/utils/utils'

useHead({ title: 'Tours | Touri' })

const route = useRoute()
const tourStore = useTourStore()
const drawer = ref(false)
const results = ref<HTMLElement | null>(null)

const counter = computed(() => {
  if (tourStore.tourInfosLoading && !tourStore.tourInfos.length) return 'Looking for tours'
  if (!tourStore.resultsLength) return 'Nothing found'
  return `${tourStore.firstShown} to ${tourStore.lastShown} of ${plural(tourStore.resultsLength, 'tour')}`
})

const flip = () => {
  tourStore.desc = !tourStore.desc
  tourStore.getTourInfos()
}
const drop = (remove: () => void) => {
  remove()
  tourStore.getTourInfos()
}

const open = () => {
  if (route.path !== '/toures') return
  tourStore.setFromQuery(route.query)
  tourStore.getTourInfos()
}
onMounted(open)
watch(() => route.query, open)
</script>
