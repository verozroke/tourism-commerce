<template>
  <section id="contact" class="page scroll-mt-24 py-12 sm:py-16">
    <CarouselButtonRow title="Still have a question?" subtitle="Write to us, we answer within two or three working days." />
    <div class="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-[1fr_1.4fr]">
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        <div v-for="card in cards" :key="card.title" class="flex flex-col items-start rounded-3xl p-6 sm:p-8"
          :class="card.dark ? 'bg-oxford text-white dark:bg-muted' : 'bg-seagreen text-oxford'">
          <v-icon size="32">{{ card.icon }}</v-icon>
          <h3 class="mt-4 text-xl font-semibold tracking-tight">{{ card.title }}</h3>
          <p class="mt-1 leading-relaxed">{{ card.text }}</p>
          <button type="button" class="mt-3 flex min-h-[44px] items-center gap-2 text-left font-semibold underline-offset-4 hover:underline"
            @click="copy(card.value)">{{ card.value }}<v-icon size="18">mdi-content-copy</v-icon></button>
        </div>
      </div>
      <form class="panel flex flex-col gap-4 p-5 sm:p-8" novalidate @submit.prevent="send">
        <div>
          <label class="label" for="contact-email">Your email</label>
          <input id="contact-email" v-model="email" type="email" autocomplete="email" class="field" placeholder="you@example.com">
        </div>
        <div class="flex flex-1 flex-col">
          <label class="label" for="contact-message">Question</label>
          <textarea id="contact-message" v-model="message" class="field h-auto min-h-[140px] flex-1 resize-y py-3 leading-relaxed"
            placeholder="We are four, two of us are children, and we want to see Charyn in May" />
        </div>
        <v-btn type="submit" color="primary" height="48" :loading="isLoading" class="self-stretch sm:self-start sm:px-8">Send</v-btn>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CONTACT_EMAIL, CONTACT_PHONE } from '~/constants/constants'
import { useToast } from '~/hooks/use-toast'
import demoService from '~/services/demo.service'
import { copyText, isEmail } from '~/utils/utils'

const cards = [
  { title: 'Choosing a tour', text: 'Dates, routes and groups.', value: CONTACT_EMAIL, icon: 'mdi-email-outline', dark: false },
  { title: 'Already on the way', text: 'For travellers with a booking.', value: CONTACT_PHONE, icon: 'mdi-headset', dark: true },
]

const { demo } = useRuntimeConfig().public
const { toast } = useToast()
const email = ref('')
const message = ref('')
const isLoading = ref(false)

const copy = async (value: string) => {
  if (await copyText(value)) toast.success({ message: `Copied ${value}` })
  else toast.error({ message: 'Could not copy' })
}

const send = async () => {
  if (!isEmail(email.value.trim())) return toast.error({ message: 'Check the email address' })
  if (message.value.trim().length < 10) return toast.error({ message: 'Write a few words about your question' })

  if (!demo) {
    // The server has no endpoint for letters, so the form opens the mail program with everything filled in
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Question about a tour')}&body=${encodeURIComponent(`${message.value.trim()}\n\n${email.value.trim()}`)}`
    return
  }
  isLoading.value = true
  toast.success({ message: await demoService.sendMessage({ email: email.value.trim(), message: message.value.trim() }) })
  isLoading.value = false
  email.value = message.value = ''
}
</script>
