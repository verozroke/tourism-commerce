<template>
  <div class="flex flex-col gap-4">
    <form v-if="store.canReview" class="rounded-2xl bg-muted p-5" novalidate @submit.prevent="submit">
      <h3 class="font-semibold">You have been on this tour. How was it?</h3>
      <label class="sr-only" for="review-title">Title</label>
      <input id="review-title" v-model="title" class="field mt-4" maxlength="80" placeholder="In a few words">
      <label class="sr-only" for="review-text">Review</label>
      <textarea id="review-text" v-model="text" class="field mt-3 h-auto min-h-[110px] py-3 leading-relaxed" maxlength="1000"
        placeholder="What was good, what to be ready for" />
      <v-btn type="submit" color="primary" class="mt-3" :loading="isLoading">Publish</v-btn>
    </form>
    <p v-else class="text-muted-foreground">Reviews are written by travellers who have completed the tour.</p>
    <ReviewItem v-for="item in reviews" :key="item.id" :review="item" :own="item.userId === userStore.user?.id"
      @delete="store.deleteReview(item.id)" />
  </div>
</template>

<script setup lang="ts">
import { useToast } from '~/hooks/use-toast'
import { useTourDetailStore } from '~/stores/TourDetailStore'
import { useUserStore } from '~/stores/UserStore'

const { toast } = useToast()
const store = useTourDetailStore()
const userStore = useUserStore()

const title = ref('')
const text = ref('')
const isLoading = ref(false)
const reviews = computed(() =>
  [...(store.tourInfo?.reviews ?? [])].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)))

const submit = async () => {
  if (!title.value.trim() || !text.value.trim()) {
    toast.error({ message: 'Write a title and a few words' })
    return
  }
  isLoading.value = true
  if (await store.addReview(title.value.trim(), text.value.trim())) title.value = text.value = ''
  isLoading.value = false
}
</script>
