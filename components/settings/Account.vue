<template>
  <div class="flex max-w-2xl flex-col gap-5">
    <v-form class="panel p-5 sm:p-6" @submit.prevent="submit($event, settingStore.saveImage)">
      <h2 class="text-lg font-semibold">Avatar</h2>
      <div class="mt-4 flex items-center gap-4">
        <Avatar :name="userStore.user?.name" :src="settingStore.imageUrlInput" class="h-20 w-20 text-2xl" />
        <div class="flex flex-wrap gap-2">
          <button v-for="(url, i) in avatarPresets" :key="url" type="button" :aria-label="`Picture ${i + 1}`"
            :aria-pressed="settingStore.imageUrlInput === url" class="h-11 w-11 overflow-hidden rounded-full"
            :class="settingStore.imageUrlInput === url ? 'ring-2 ring-seagreen ring-offset-2 ring-offset-card' : ''"
            @click="settingStore.imageUrlInput = url"><img :src="url" alt="" class="h-full w-full object-cover"></button>
        </div>
      </div>
      <v-text-field v-model="settingStore.imageUrlInput" :rules="imageURLRules" label="Or a link to a picture" class="mt-5" />
      <v-btn type="submit" color="primary">Save avatar</v-btn>
    </v-form>

    <v-form class="panel p-5 sm:p-6" @submit.prevent="submit($event, settingStore.saveUsername)">
      <h2 class="mb-4 text-lg font-semibold">Name</h2>
      <v-text-field v-model="settingStore.nameInput" :rules="nameRules" label="Name" autocomplete="name" />
      <v-btn type="submit" color="primary">Save name</v-btn>
    </v-form>

    <v-form class="panel p-5 sm:p-6" @submit.prevent="submit($event, settingStore.saveEmail)">
      <h2 class="mb-4 text-lg font-semibold">Email</h2>
      <v-text-field v-model="settingStore.emailInput" :rules="emailRules" label="Email" type="email" autocomplete="email" />
      <v-btn type="submit" color="primary">Save email</v-btn>
    </v-form>

    <v-form ref="passwordForm" class="panel p-5 sm:p-6" @submit.prevent="submit($event, changePassword)">
      <h2 class="text-lg font-semibold">Password</h2>
      <p class="mb-4 mt-1 text-muted-foreground">From 8 to 20 characters.<template v-if="demo"> In the demo it starts as {{ demoPassword }}.</template></p>
      <v-text-field v-model="settingStore.oldPasswordInput" :rules="passwordRules" type="password" label="Current password"
        autocomplete="current-password" />
      <v-text-field v-model="settingStore.newPasswordInput" :rules="passwordRules" type="password" label="New password"
        autocomplete="new-password" />
      <v-text-field v-model="settingStore.newPasswordRepeatInput" :rules="repeatRules" type="password" label="New password again"
        autocomplete="new-password" />
      <v-btn type="submit" color="primary">Change password</v-btn>
    </v-form>
  </div>
</template>

<script setup lang="ts">
import { avatarPresets } from '~/constants/constants'
import { useSettingStore } from '~/stores/SettingStore'
import { useUserStore } from '~/stores/UserStore'
import { isEmail, isValidUrl } from '~/utils/utils'

const { demo } = useRuntimeConfig().public
const demoPassword = 'demo-tour'
const userStore = useUserStore()
const settingStore = useSettingStore()
const passwordForm = ref<any>(null)

const nameRules = [(v: string) => !!v?.trim() || 'Enter your name']
const emailRules = [(v: string) => !!v || 'Enter your email', (v: string) => isEmail(v) || 'This does not look like an email']
const imageURLRules = [(v: string) => !v || avatarPresets.includes(v) || isValidUrl(v) || 'Paste a full link, starting with https://']
const passwordRules = [
  (v: string) => !!v || 'Enter a password',
  (v: string) => (v?.length >= 8 && v.length <= 20) || 'From 8 to 20 characters',
]
const repeatRules = [(v: string) => v === settingStore.newPasswordInput || 'Passwords do not match']

// Vuetify adds a promise with the result of validation to the submit event
const submit = async (event: any, save: () => Promise<boolean>) => {
  const { valid } = await event
  if (valid) await save()
}

const changePassword = async () => {
  const done = await settingStore.savePassword()
  if (done) passwordForm.value?.reset()
  return done
}
</script>
