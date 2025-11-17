import { apiClient } from '../../shared/lib/api.js'
import { API_CONFIG } from '../../shared/config/api.js'

export const stabilityApi = {
  getIndex: (locationId, level, fromDays = 30) => {
    return apiClient.post(API_CONFIG.ENDPOINTS.STABILITY.INDEX, {
      location_id: locationId,
      level,
      from_days: fromDays
    })
  },

  getPolygon: (locationId, level) => {
    return apiClient.post(API_CONFIG.ENDPOINTS.STABILITY.POLYGON, {
      location_id: locationId,
      level
    })
  },

  getViewportData: (bounds, zoomLevel, fromDays = 30) => {
    return apiClient.post(API_CONFIG.ENDPOINTS.STABILITY.VIEWPORT, {
      bounds: {
        north_east: {
          lat: bounds.northEast.lat,
          lon: bounds.northEast.lng
        },
        south_west: {
          lat: bounds.southWest.lat,
          lon: bounds.southWest.lng
        }
      },
      zoom_level: zoomLevel,
      from_days: fromDays
    })
  }
}