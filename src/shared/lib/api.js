import { API_CONFIG } from '../config/api.js'

class ApiClient {
  constructor(baseURL = API_CONFIG.BASE_URL) {
    this.baseURL = baseURL
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    }

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body)
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      return result.data || result
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  get(endpoint, params = {}) {
    const searchParams = new URLSearchParams(params)
    const url = searchParams.toString() ? `${endpoint}?${searchParams}` : endpoint
    return this.request(url, { method: 'GET' })
  }

  post(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: data
    })
  }
}

export const apiClient = new ApiClient()

export const formatDate = (date) => {
  return date.toISOString().split('T')[0]
}

export const formatDateTime = (date) => {
  return date.toISOString()
}

export const formatBounds = (bounds) => {
  const { northEast, southWest } = bounds
  return `${northEast.lat},${northEast.lng},${southWest.lat},${southWest.lng}`
}