import axios from 'axios'
import type {
  ChangeAvatarValidator,
  ChangeEmailValidator,
  ChangeNameValidator,
  ChangePasswordValidator,
} from '~/stores/SettingStore'
import type { MessageResponse } from '~/types/response'

class UserService {
  async changeAvatar(userId: string, body: ChangeAvatarValidator) {
    const { data } = await axios.patch<MessageResponse>(`/users/${userId}/avatar`, body)
    return data.message
  }

  async changeName(userId: string, body: ChangeNameValidator) {
    const { data } = await axios.patch<MessageResponse>(`/users/${userId}/name`, body)
    return data.message
  }

  async changeEmail(userId: string, body: ChangeEmailValidator) {
    const { data } = await axios.patch<MessageResponse>(`/users/${userId}/email`, body)
    return data.message
  }

  async changePassword(userId: string, body: ChangePasswordValidator) {
    const { data } = await axios.patch<MessageResponse>(`/users/${userId}/password`, body)
    return data.message
  }
}

export default new UserService()
