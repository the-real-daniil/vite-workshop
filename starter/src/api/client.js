import axios from 'axios'

// ❌ Проблема #4: значения захардкожены прямо в коде
// При деплое на разные среды (dev/staging/prod) нужно менять код руками
// Секреты могут попасть в репозиторий

const BASE_URL = 'http://localhost:3000/api'   // ← должно быть import.meta.env.VITE_API_URL
const TIMEOUT = 5000                            // ← можно вынести в import.meta.env.VITE_API_TIMEOUT
const APP_VERSION = '1.0.0'                    // ← import.meta.env.VITE_APP_VERSION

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

export const fetchUser = (id) => apiClient.get(`/users/${id}`)
export const fetchDashboard = () => apiClient.get('/dashboard')
export const fetchSettings = () => apiClient.get('/settings')
