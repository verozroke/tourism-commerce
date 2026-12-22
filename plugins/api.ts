import axios from 'axios'

// The services use relative paths, the address of the API is set here.
export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig().public
  axios.defaults.baseURL = config.apiUrl as string
  axios.defaults.withCredentials = true

  if (config.demo) {
    const { demoAdapter } = await import('~/demo/adapter')
    axios.defaults.adapter = demoAdapter
  }
})
