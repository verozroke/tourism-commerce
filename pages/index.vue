<template>
  <main>
    <HomeHero />
    <HomeFeaturedToures />
    <HomeDestination />
    <HomeTourGuides />
    <HomeCheckAll />
    <HomeSubscribe />
    <HomeFaq />
    <HomeContactUs />
  </main>
</template>

<script setup lang="ts">
useHead({ title: 'Touri: tours across Kazakhstan and Central Asia' })

const route = useRoute()

// Links to "FAQ" and "Write to us" from any page. The lists above load after the page, so scroll again when they are in.
const scrollToHash = () => {
  if (/^#[\w-]+$/.test(route.hash)) document.querySelector(route.hash)?.scrollIntoView()
}
onMounted(() => { [50, 700].forEach(delay => setTimeout(scrollToHash, delay)) })
watch(() => route.hash, () => nextTick(scrollToHash))
</script>
