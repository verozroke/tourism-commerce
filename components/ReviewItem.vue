<template>
  <article class="rounded-2xl border bg-card p-5">
    <div class="flex items-center gap-3">
      <Avatar :name="review.user.name" :src="review.user.avatarUrl" class="h-11 w-11 text-sm" />
      <div class="min-w-0 flex-1">
        <div class="truncate font-medium">{{ review.user.name }}</div>
        <div class="text-sm text-muted-foreground">{{ formatDate(review.createdAt) }}</div>
      </div>
      <v-btn v-if="own" icon="mdi-delete-outline" variant="text" size="default" aria-label="Delete my review" @click="$emit('delete')" />
    </div>
    <h3 class="mt-4 font-semibold">{{ review.title }}</h3>
    <p class="mt-1 whitespace-pre-line break-words leading-relaxed">{{ review.text }}</p>
  </article>
</template>

<script setup lang="ts">
import type { Review } from '~/types/tour'
import type { User } from '~/types/user'
import { formatDate } from '~/utils/utils'

defineProps<{ review: Review & { user: User }; own?: boolean }>()
defineEmits<{ delete: [] }>()
</script>
