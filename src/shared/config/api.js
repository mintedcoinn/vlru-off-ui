export const API_CONFIG = {
  BASE_URL: 'http://localhost:8696',
  ENDPOINTS: {
    BLACKOUTS: {
      SUMMARY: '/api/v1/blackouts/summary',
      MONITORING: '/api/v1/blackouts/monitoring',
      MAP: '/api/v1/blackouts/map',
      DETAILS: '/api/v1/blackouts/details',
      LAST: '/api/v1/blackouts/last'
    },
    STABILITY: {
      INDEX: '/api/v1/stability/index',
      POLYGON: '/api/v1/stability/polygon',
      VIEWPORT: '/api/v1/stability/viewport'
    },
    ORGANIZATIONS: '/api/v1/organizations',
    ADDRESSES: {
      SEARCH: '/api/v1/addresses/search'
    }
  }
}