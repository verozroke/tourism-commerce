<template>
  <img v-if="src && !broken" :src="src" :alt="`Avatar of ${name}`" class="shrink-0 rounded-full object-cover object-center"
    @error="broken = true">
  <span v-else aria-hidden="true"
    class="flex shrink-0 items-center justify-center rounded-full bg-celeste font-semibold text-oxford">{{ initials }}</span>
</template>

<script setup lang="ts">
const props = defineProps<{ name?: string; src?: string | null }>()

const broken = ref(false)
watch(() => props.src, () => { broken.value = false })
const initials = computed(() => (props.name ?? '').trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase() || '?')
</script>
