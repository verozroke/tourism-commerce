<template>
  <section>
    <h2 class="text-xl font-semibold sm:text-2xl">Completed ({{ store.closedBookings.length }})</h2>
    <div class="mt-4 grid gap-4">
      <MyToureBookingCard v-for="booking in store.closedBookings" :key="booking.id" :booking="booking">
        <v-btn variant="outlined" @click="router.push({ path: `/toure/${booking.tourInfoId}`, query: { tab: 'Reviews' } })">Write a review</v-btn>
      </MyToureBookingCard>
    </div>
    <p v-if="!store.closedBookings.length" class="text-muted-foreground">Tours you have been on will be here.</p>
  </section>
</template>

<script setup lang="ts">
import { useMyToureStore } from '~/stores/MyToureStore'

const router = useRouter()
const store = useMyToureStore()
</script>
