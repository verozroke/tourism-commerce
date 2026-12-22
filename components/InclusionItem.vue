<template>
  <li class="flex items-start gap-3">
    <v-icon size="22" :class="type === 'Plus' ? 'text-seagreen' : 'text-muted-foreground'">
      {{ type === 'Plus' ? 'mdi-check' : 'mdi-minus' }}</v-icon>
    <span>{{ text }}</span>
  </li>
</template>

<script setup lang="ts">
import type { InclusionType } from '~/types/client'
defineProps<{ type: InclusionType; text: string }>()
</script>
