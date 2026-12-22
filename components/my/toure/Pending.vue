<template>
  <section>
    <h2 class="text-xl font-semibold sm:text-2xl">Upcoming ({{ store.pendingBookings.length }})</h2>
    <div class="mt-4 grid gap-4">
      <MyToureBookingCard v-for="booking in store.pendingBookings" :key="booking.id" :booking="booking">
        <v-btn variant="outlined" @click="toCancel = booking">Cancel</v-btn>
      </MyToureBookingCard>
    </div>
    <p v-if="!store.pendingBookings.length" class="text-muted-foreground">No bookings yet.
      <NuxtLink to="/toures" class="link inline-flex min-h-[44px] items-center">Choose a tour</NuxtLink></p>

    <v-dialog v-model="isOpen" max-width="420">
      <div class="rounded-3xl bg-card p-6 text-foreground">
        <h2 class="text-xl font-semibold">Cancel this booking?</h2>
        <p class="mt-2 leading-relaxed text-muted-foreground">{{ toCancel?.tour.title }}, {{ toCancel ? formatDate(toCancel.date) : '' }}. Your seats will go
          to other travellers.</p>
        <div class="mt-6 grid grid-cols-2 gap-3">
          <v-btn variant="outlined" @click="isOpen = false">Keep it</v-btn>
          <v-btn color="error" :loading="isLoading" @click="cancel">Cancel it</v-btn>
        </div>
      </div>
    </v-dialog>
  </section>
</template>

<script setup lang="ts">
import { type Booking, useMyToureStore } from '~/stores/MyToureStore'
import { formatDate } from '~/utils/utils'

const store = useMyToureStore()
const toCancel = ref<Booking | null>(null)
const isLoading = ref(false)
const isOpen = computed({ get: () => !!toCancel.value, set: value => { if (!value) toCancel.value = null } })

const cancel = async () => {
  isLoading.value = true
  await store.cancelBooking(toCancel.value!.id)
  isLoading.value = false
  toCancel.value = null
}
</script>
