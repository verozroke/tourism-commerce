<template>
  <section id="faq" class="page scroll-mt-24 py-12 sm:py-16">
    <CarouselButtonRow title="Before you book" subtitle="What people ask us most often." />
    <v-expansion-panels class="mt-6 sm:mt-8" variant="accordion" flat>
      <v-expansion-panel v-for="item in items" :key="item.question" class="border-b">
        <v-expansion-panel-title class="min-h-[64px] px-0 text-base font-medium sm:text-lg">{{ item.question }}</v-expansion-panel-title>
        <v-expansion-panel-text class="faq-text leading-relaxed text-muted-foreground">{{ item.answer }}</v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </section>
</template>

<script setup lang="ts">
const items = [
  { question: 'Do I pay when I book?', answer: 'No. A booking holds your seat. The guide writes to you, confirms the date and only then you pay.' },
  { question: 'Can I cancel?', answer: 'Yes, in “My tours”. Tours with the free cancellation mark cost nothing to cancel up to 48 hours before the start.' },
  { question: 'What if the group is not full?', answer: 'Most tours run from two people. If we cannot run yours, we offer another date or return the money.' },
  { question: 'Can we have a tour only for us?', answer: 'Look for “Private groups” in the filters, or write to us with the number of people and dates.' },
  { question: 'What language do guides speak?', answer: 'English and Russian on every tour, Kazakh, Kyrgyz or Uzbek on most of them.' },
]
</script>

<style scoped>
.faq-text :deep(.v-expansion-panel-text__wrapper) { padding: 0 0 20px; }
</style>
