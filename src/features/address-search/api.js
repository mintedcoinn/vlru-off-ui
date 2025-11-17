import { apiClient } from '../../shared/lib/api.js'
import { API_CONFIG } from '../../shared/config/api.js'

export const addressSearchApi = {
  search: (query) => {
    return apiClient.get(API_CONFIG.ENDPOINTS.ADDRESSES.SEARCH, { query })
  }
}