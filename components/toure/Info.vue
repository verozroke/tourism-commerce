<template>
  <div v-if="tour">
    <div class="text-sm text-muted-foreground">
      <NuxtLink to="/toures" class="link inline-flex min-h-[44px] items-center sm:min-h-0">Tours</NuxtLink>
      <span class="mx-2">/</span>{{ tour.location }}
    </div>
    <div class="mt-1 flex items-start justify-between gap-4 sm:mt-3">
      <h1 class="h1 min-w-0">{{ tour.title }}</h1>
      <div class="flex shrink-0 gap-1">
        <v-btn icon="mdi-share-variant-outline" variant="text" size="default" aria-label="Copy link" @click="share" />
        <v-btn :icon="store.isLiked ? 'mdi-heart' : 'mdi-heart-outline'" :class="store.isLiked ? 'text-[#E0315F]' : ''" variant="text"
          size="default" :aria-pressed="store.isLiked" :aria-label="store.isLiked ? 'Remove from favourites' : 'Add to favourites'"
          @click="store.likeTour()" />
      </div>
    </div>
    <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
      <Stars :rate="tour.rate" :rate-amount="tour.rateAmount" />
      <span v-for="special in tour.specials" :key="special.id" class="rounded-full bg-muted px-3 py-1 text-sm">{{ labelOf(specialOptions, special.name) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { labelOf, specialOptions } from '~/constants/constants'
import { useToast } from '~/hooks/use-toast'
import { useTourDetailStore } from '~/stores/TourDetailStore'
import { copyText } from '~/utils/utils'

const router = useRouter()
const { toast } = useToast()
const store = useTourDetailStore()
const tour = computed(() => store.tourInfo)

const share = async () => {
  const link = new URL(router.resolve(`/toure/${tour.value!.id}`).href, window.location.href).href
  if (await copyText(link)) toast.success({ message: 'Link copied' })
  else toast.error({ message: 'Could not copy the link' })
}
</script>
