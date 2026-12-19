import api from './api'
import type { ApiResponse } from './api'

export interface User {
  id: number
  name: string
  email: string
}

export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  name: string
  email: string
  password: string
  password_confirmation: string
}


export interface AuthData {
  user: User
  token: string
}

export interface LogoutResponse {
  message: string
}


export async function login(credentials: LoginForm): Promise<ApiResponse<AuthData>> {

  const response = await api.post<ApiResponse<AuthData>>(
    '/login',
    credentials
  )

  return response.data
}

export async function register(credentials: RegisterForm): Promise<ApiResponse<AuthData>> {

  const response = await api.post<ApiResponse<AuthData>>(
    '/register',
    credentials
  )

  return response.data
}

export async function logout(
  token?: string
): Promise<LogoutResponse> {

  const response = await api.post<LogoutResponse>(
    '/logout',
    undefined,
    token
      ? {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      : undefined
  )

  return response.data

}