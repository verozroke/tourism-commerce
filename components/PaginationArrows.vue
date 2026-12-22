<template>
  <v-pagination v-if="tourStore.pagesLength > 1" :model-value="tourStore.page" :length="tourStore.pagesLength" :total-visible="5"
    active-color="primary" density="comfortable" rounded="circle" @update:model-value="change" />
</template>

<script setup lang="ts">
import { useTourStore } from '~/stores/TourStore'

const tourStore = useTourStore()
const emit = defineEmits<{ change: [] }>()

const change = async (value: number) => {
  await tourStore.getPage(value)
  emit('change')
}
</script>
