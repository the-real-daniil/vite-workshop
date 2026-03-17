import axios from 'axios'

// ✅ Fix #4: значения берутся из переменных окружения
// .env.local для локалки, .env.production для прода — код не меняется
const BASE_URL   = import.meta.env.VITE_API_URL
const TIMEOUT    = Number(import.meta.env.VITE_API_TIMEOUT) || 5000
const APP_VERSION = import.meta.env.VITE_APP_VERSION

// Явная проверка при старте — упадёт с понятной ошибкой, а не в рантайме
if (!BASE_URL) {
  throw new Error('VITE_API_URL is not defined. Check your .env.local file.')
}

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: TIMEOUT,
  headers: {
    'X-App-Version': APP_VERSION,
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const fetchUser      = (id) => apiClient.get(`/users/${id}`)
export const fetchDashboard = ()    => apiClient.get('/dashboard')
export const fetchSettings  = ()    => apiClient.get('/settings')
