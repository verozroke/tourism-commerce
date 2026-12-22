<template>
  <div>
    <v-tabs v-model="tab" color="primary" class="border-b" density="default" show-arrows>
      <v-tab v-for="name in tabs" :key="name" :value="name" size="default" variant="text" rounded="0" class="px-3 sm:px-4">
        {{ name }}<span v-if="name === 'Reviews' && reviews" class="ml-1.5 text-muted-foreground">{{ reviews }}</span></v-tab>
    </v-tabs>
    <v-window v-model="tab" :touch="false" class="pt-6">
      <v-window-item value="Overview"><ToureTabOverview /></v-window-item>
      <v-window-item value="Itinerary"><ToureTabItinerary /></v-window-item>
      <v-window-item value="Inclusions"><ToureTabInclusions /></v-window-item>
      <v-window-item value="Reviews"><ToureTabReviews /></v-window-item>
      <v-window-item value="FAQ"><ToureTabFAQ /></v-window-item>
    </v-window>
  </div>
</template>

<script setup lang="ts">
import { useTourDetailStore } from '~/stores/TourDetailStore'

const tabs = ['Overview', 'Itinerary', 'Inclusions', 'Reviews', 'FAQ']
const route = useRoute()
const store = useTourDetailStore()

const tab = ref(tabs.find(name => name === route.query.tab) ?? 'Overview')
const reviews = computed(() => store.tourInfo?.reviews?.length)
</script>
