import axios from 'axios'
import type { MessageResponse } from '~/types/response'

class EmailService {
  async sendEmail({ email }: { email: string }) {
    const { data } = await axios.post<MessageResponse>('/emails/email', { email })
    return data
  }
}

export default new EmailService()
