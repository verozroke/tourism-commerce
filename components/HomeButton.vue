<template>
  <v-btn variant="text" prepend-icon="mdi-arrow-left" class="-ml-3" @click="router.push('/')">Home</v-btn>
</template>

<script setup lang="ts">
const router = useRouter()
</script>
