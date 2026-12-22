<template>
  <v-dialog v-model="searchStore.dialog" max-width="600">
    <div class="flex max-h-[85vh] w-full flex-col overflow-hidden rounded-3xl bg-card p-5 text-foreground sm:p-6">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2 class="text-2xl font-semibold tracking-tight">Search tours</h2>
          <p class="mt-1 text-muted-foreground">Type a place or a part of the name.</p>
        </div>
        <v-btn icon="mdi-close" variant="text" size="default" aria-label="Close" class="-mr-2 -mt-2"
          @click="searchStore.dialog = false" />
      </div>
      <v-text-field v-model="searchStore.query" class="mt-5 shrink-0 grow-0" label="Tour name" placeholder="Charyn, Samarkand, yurt"
        autofocus clearable hide-details prepend-inner-icon="mdi-magnify" :loading="searchStore.isLoading"
        @update:model-value="searchStore.search" />
      <div class="mt-4 flex min-h-0 flex-col gap-2 overflow-y-auto">
        <SearchItem v-for="tour in searchStore.searchedTourInfos" :key="tour.id" :tour-info="tour" @pick="open(tour.id)" />
        <p v-if="searchStore.searchedFor && !searchStore.searchedTourInfos.length" class="py-6 text-center text-muted-foreground">
          Nothing found for “{{ searchStore.searchedFor }}”. Try a shorter word or a random tour.
        </p>
      </div>
      <v-btn class="mt-4 self-start" prepend-icon="mdi-shuffle-variant" variant="tonal" @click="openRandom">Random tour</v-btn>
    </div>
  </v-dialog>
</template>

<script setup lang="ts">
import { useToast } from '~/hooks/use-toast'
import { useSearchStore } from '~/stores/SearchStore'

const router = useRouter()
const { toast } = useToast()
const searchStore = useSearchStore()

const open = (id: string) => {
  searchStore.dialog = false
  router.push(`/toure/${id}`)
}

const openRandom = async () => {
  try {
    const tour = await searchStore.getRandom()
    if (tour) open(tour.id)
  } catch {
    toast.error({ message: 'Could not get tours' })
  }
}

watch(() => searchStore.dialog, isOpen => { if (!isOpen) searchStore.clear() })
</script>
