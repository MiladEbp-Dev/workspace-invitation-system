import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import {
  login as loginService,
  register as registerService,
  logout as logoutService,
} from '@/services/auth.service'

import type {
  User,
  LoginForm,
  RegisterForm,
  AuthData,
} from '@/services/auth.service'

export const useAuthStore = defineStore('auth', () => {

  // State

  const user = ref<User | null>(null)

  const token = ref<string | null>(null)

  const isLoading = ref<boolean>(false)

  const lastActivityAt = ref<number | null>(null)

  const idleTimeout =
    Number(import.meta.env.VITE_AUTH_IDLE_TIMEOUT || 5) * 60 * 1000

  // Getters

  const isAuthenticated = computed(() => {
    return !!token.value && !!user.value
  })

  // Authentication Management

  function updateLastActivity(): void {

    if (!isAuthenticated.value) return

    lastActivityAt.value = Date.now()

    localStorage.setItem(
      'auth_last_activity',
      String(lastActivityAt.value)
    )

  }  


  function isIdleExpired(): boolean {

    if (lastActivityAt.value === null) {
      return true
    }

    return Date.now() - lastActivityAt.value >= idleTimeout

  }

  function setAuth(data: AuthData): void {

    user.value = data.user

    token.value = data.token

    localStorage.setItem('auth_user', JSON.stringify(data.user))

    localStorage.setItem('auth_token', data.token)

    updateLastActivity()

  }

  function clearAuth(): void {

    user.value = null

    token.value = null

    lastActivityAt.value = null

    localStorage.removeItem('auth_user')

    localStorage.removeItem('auth_token')

    localStorage.removeItem('auth_last_activity')

  }

  function restoreAuth(): void {

    const storedUser = localStorage.getItem('auth_user')

    const storedToken = localStorage.getItem('auth_token')

    const storedLastActivity = localStorage.getItem(
      'auth_last_activity'
    )

    if (!storedUser || !storedToken || !storedLastActivity) {

      clearAuth()

      return

    }

    try {

      user.value = JSON.parse(storedUser) as User

      token.value = storedToken

      lastActivityAt.value = Number(storedLastActivity)

      if (
        !isAuthenticated.value ||
        !Number.isFinite(lastActivityAt.value) ||
        lastActivityAt.value <= 0 ||
        lastActivityAt.value > Date.now() ||
        isIdleExpired()
      ) {

        clearAuth()

      }

    } catch {

      clearAuth()

    }

  }

  // Actions

  async function login(credentials: LoginForm): Promise<void> {

    isLoading.value = true

    try {

      const response = await loginService(credentials)

      setAuth(response.data)

    } finally {

      isLoading.value = false

    }
  }

  async function register(credentials: RegisterForm): Promise<void> {

    isLoading.value = true

    try {

      const response = await registerService(credentials)

      setAuth(response.data)

    } finally {

      isLoading.value = false

    }
  }

  async function logout(): Promise<void> {

    if (isLoading.value) return

    isLoading.value = true

    try {

      await logoutService()

      clearAuth()

    } finally {

      isLoading.value = false

    }
  }


  async function idleLogout(): Promise<void> {

    const expiredToken = token.value

    clearAuth()

    if (!expiredToken) return

    try {

      await logoutService(expiredToken)

    } catch (error) {

      console.error('Idle logout failed:', error)

    }

  }

  return {
    user,
    token,
    isLoading,
    lastActivityAt,
    isAuthenticated,
    
    login,
    register,
    logout,
    idleLogout,

    setAuth,
    clearAuth,
    restoreAuth,

    updateLastActivity,
    isIdleExpired,
  }

})