<template>
  <div>
    <p class="leading-relaxed">{{ store.tourInfo?.inclusionText }}</p>
    <div class="mt-6 grid gap-8 sm:grid-cols-2">
      <div v-for="group in groups" :key="group.title">
        <h3 class="font-semibold">{{ group.title }}</h3>
        <ul class="mt-3 flex flex-col gap-3">
          <InclusionItem v-for="item in group.items" :key="item.id" :type="item.type" :text="item.text" />
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTourDetailStore } from '~/stores/TourDetailStore'

const store = useTourDetailStore()
const groups = computed(() => {
  const items = store.tourInfo?.inclusions ?? []
  return [
    { title: 'Included', items: items.filter(item => item.type === 'Plus') },
    { title: 'Not included', items: items.filter(item => item.type === 'Minus') },
  ].filter(group => group.items.length)
})
</script>
