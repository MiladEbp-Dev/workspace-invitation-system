import axios from 'axios'
import { useAuthStore } from '@/stores/auth.store'

export interface ApiResponse<Type> {
  message: string
  data: Type
}

export interface ApiErrorResponse {
  message: string
  errors?: Record<string, string[]>
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,

  timeout: 15000,

  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})


// Request Interceptor

api.interceptors.request.use(
  (config) => {

    const authStore = useAuthStore()

    if (authStore.token) {

      if (
        config.url !== '/logout' &&
        authStore.isIdleExpired()
      ) {

        authStore.clearAuth()

        throw new axios.CanceledError(
          'Session expired due to inactivity.'
        )

      }

      if (!config.headers.Authorization) {

        config.headers.Authorization =
          `Bearer ${authStore.token}`

      }

    }

    return config

  },

  (error) => {
    return Promise.reject(error)
  }
)
// Response Interceptor



api.interceptors.response.use(
  (response) => {

    const authStore = useAuthStore()

    if (
      authStore.isAuthenticated &&
      response.config.url !== '/logout' &&
      response.config.headers.Authorization ===
        `Bearer ${authStore.token}`
    ) {

      authStore.updateLastActivity()

    }

    return response

  },

  (error) => {

    const authStore = useAuthStore()

    if (
      error.response?.status === 401 &&
      authStore.token &&
      error.config?.headers?.Authorization ===
        `Bearer ${authStore.token}`
    ) {

      authStore.clearAuth()

    }

    return Promise.reject(error)

  }
)

export default api