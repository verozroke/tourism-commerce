<template>
  <button type="button" class="flex h-11 w-11 items-center justify-center rounded-full bg-white text-oxford shadow-sm"
    :aria-pressed="liked" :aria-label="liked ? 'Remove from favourites' : 'Add to favourites'"
    @click.stop.prevent="userStore.likeTour(tourId)">
    <v-icon size="22" :class="liked ? 'text-[#E0315F]' : ''">{{ liked ? 'mdi-heart' : 'mdi-heart-outline' }}</v-icon>
  </button>
</template>

<script setup lang="ts">
import { useUserStore } from '~/stores/UserStore'

const props = defineProps<{ tourId: string }>()
const userStore = useUserStore()
const liked = computed(() => userStore.isLiked(props.tourId))
</script>
