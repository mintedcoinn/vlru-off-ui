import { apiClient } from '../../shared/lib/api.js'
import { API_CONFIG } from '../../shared/config/api.js'

export const organizationsApi = {
  getList: (count = 10) => {
    return apiClient.get(API_CONFIG.ENDPOINTS.ORGANIZATIONS, { count })
  }
}