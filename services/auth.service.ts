import axios from 'axios'
import type { User } from '~/types/user'

export type LoginUserValidator = { email: string; password: string }
export type RegisterUserValidator = { email: string; name: string; password: string }

class AuthService {
  async login(body: LoginUserValidator) {
    const { data } = await axios.post('/auth/signin', body)
    return data
  }

  async register(body: RegisterUserValidator) {
    const { data } = await axios.post('/auth/signup', body)
    return data
  }

  async fetchUser() {
    const { data } = await axios.get('/users/hash')
    return data.user as User
  }

  async signOut() {
    const { data } = await axios.get('/auth/signout')
    return data
  }
}

export default new AuthService()
