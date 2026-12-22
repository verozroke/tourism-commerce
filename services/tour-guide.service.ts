import axios from 'axios'
import type { TourGuide } from '~/types/client'

class TourGuideService {
  async getTourGuides() {
    const { data } = await axios.get<TourGuide[]>('/tour-guides')
    return data
  }
}

export default new TourGuideService()
