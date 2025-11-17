import { apiClient, formatBounds } from '../../shared/lib/api.js'
import { API_CONFIG } from '../../shared/config/api.js'

export const blackoutsApi = {
  getSummary: (date) => {
    const params = {}
    if (date && typeof date === 'string') {
      params.date = date
    }
    return apiClient.get(API_CONFIG.ENDPOINTS.BLACKOUTS.SUMMARY, params)
  },

  getMonitoring: (startDate, endDate, granularity = 'day') => {
    return apiClient.get(API_CONFIG.ENDPOINTS.BLACKOUTS.MONITORING, {
      start_date: startDate,
      end_date: endDate,
      granularity
    })
  },

  getMapData: (bounds, types = []) => {
    const boundsString = typeof bounds === 'string' ? bounds : formatBounds(bounds)
    const params = { bounds: boundsString }
    if (types.length > 0) {
      params['types[]'] = types
    }
    return apiClient.get(API_CONFIG.ENDPOINTS.BLACKOUTS.MAP, params)
  },

  getDetails: (blackoutId) => {
    return apiClient.get(API_CONFIG.ENDPOINTS.BLACKOUTS.DETAILS, {
      blackout_id: blackoutId
    })
  },

  getLast: (fromMinutes = 60) => {
    return apiClient.get(API_CONFIG.ENDPOINTS.BLACKOUTS.LAST, {
      from_minutes: fromMinutes
    })
  }
}