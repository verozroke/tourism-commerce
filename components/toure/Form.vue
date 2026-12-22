<template>
  <div v-if="store.tourInfo" class="panel p-5 sm:p-6">
    <div class="flex items-baseline gap-2">
      <span class="text-3xl font-semibold tracking-tight">{{ formatPrice(store.tourInfo.price) }}</span>
      <span class="text-muted-foreground">per person</span>
    </div>

    <div v-if="store.isBooked" class="mt-5" role="status">
      <h2 class="flex items-center gap-2 text-lg font-semibold"><v-icon class="text-seagreen">mdi-check-circle</v-icon>You are booked</h2>
      <p class="mt-2 leading-relaxed text-muted-foreground">{{ formatDate(store.formDate) }}, {{ plural(store.people, 'person', 'people') }},
        {{ formatPrice(store.total) }}. You can see or cancel it in “My tours”.</p>
      <div class="mt-5 grid gap-3">
        <v-btn color="primary" height="48" @click="router.push('/my-toures')">My tours</v-btn>
        <v-btn variant="outlined" height="48" @click="store.resetForm()">Book one more date</v-btn>
      </div>
    </div>

    <form v-else class="mt-5 flex flex-col gap-5" novalidate @submit.prevent="store.registerToTour()">
      <div>
        <label class="label" for="form-date">Date</label>
        <input id="form-date" v-model="store.formDate" type="date" class="field" :min="toInputDate(new Date())">
        <p class="mt-1.5 text-sm text-muted-foreground">Next group: {{ formatDate(store.tourInfo.date) }}</p>
      </div>
      <div v-for="row in counters" :key="row.label" class="flex items-center justify-between">
        <span><span class="block font-medium">{{ row.label }}</span></span>
        <span class="flex items-center gap-1">
          <v-btn icon="mdi-minus" variant="outlined" size="default" width="44" height="44" :disabled="row.value <= row.min"
            :aria-label="`Fewer ${row.label.toLowerCase()}`" @click="row.set(row.value - 1)" />
          <span class="w-9 text-center text-lg font-semibold tabular-nums" aria-live="polite">{{ row.value }}</span>
          <v-btn icon="mdi-plus" variant="outlined" size="default" width="44" height="44" :disabled="store.people >= store.tourInfo.groupSize"
            :aria-label="`More ${row.label.toLowerCase()}`" @click="row.set(row.value + 1)" />
        </span>
      </div>
      <p v-if="store.people >= store.tourInfo.groupSize" class="-mt-2 text-sm text-muted-foreground">
        This group is up to {{ store.tourInfo.groupSize }} people.</p>
      <div>
        <label class="label" for="form-transport">Transport</label>
        <select id="form-transport" v-model="store.formTransports" class="field">
          <option v-for="option in transportOptions" :key="option">{{ option }}</option>
        </select>
      </div>
      <div class="flex items-baseline justify-between border-t pt-4">
        <span>{{ formatPrice(store.tourInfo.price) }} × {{ store.people }}</span>
        <span class="text-xl font-semibold">{{ formatPrice(store.total) }}</span>
      </div>
      <v-btn type="submit" color="primary" height="52" :loading="store.isBooking">Book this tour</v-btn>
      <p class="-mt-2 text-center text-sm text-muted-foreground">You do not pay now</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { transportOptions } from '~/constants/constants'
import { useTourDetailStore } from '~/stores/TourDetailStore'
import { formatDate, formatPrice, plural, toInputDate } from '~/utils/utils'

const router = useRouter()
const store = useTourDetailStore()

const counters = computed(() => [
  { label: 'Adults', value: store.formAdults, min: 1, set: (value: number) => { store.formAdults = value } },
  { label: 'Children', value: store.formChildren, min: 0, set: (value: number) => { store.formChildren = value } },
])
</script>
