<template>
  <v-snackbar v-model="toastStore.snackbar" :timeout="toastStore.timeout" :color="toastStore.color" location="top center"
    class="mt-20" rounded="lg">
    <span role="status" class="block text-center text-base font-medium">{{ toastStore.message }}</span>
  </v-snackbar>
</template>

<script setup lang="ts">
import { useToastStore } from '~/stores/ToastStore'
const toastStore = useToastStore()
</script>
