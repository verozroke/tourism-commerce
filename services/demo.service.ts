import axios from 'axios'
import type { MessageResponse } from '~/types/response'

// Exists only in the demo, see demo/adapter.ts
class DemoService {
  async sendMessage(body: { email: string; message: string }) {
    const { data } = await axios.post<MessageResponse>('/demo/message', body)
    return data.message
  }

  async reset() {
    const { data } = await axios.post<MessageResponse>('/demo/reset')
    return data.message
  }
}

export default new DemoService()
