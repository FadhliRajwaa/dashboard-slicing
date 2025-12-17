import apiClient from './http'

export interface LoginPayload {
  email: string
  password: string // SHA-256 encrypted (64 char hex string)
}

export interface RegisterPayload {
  first_name: string
  last_name: string
  gender: string
  date_of_birth: string // ISO format: "1995-08-31T00:00:00.000Z"
  email: string
  phone: string // Note: API uses "phone", not "phone_number"
  address: string
  photo: File // Note: API uses "photo", not "photo_profile"
  password: string // SHA-256 encrypted
}

export interface LoginResponse {
  status: number
  iserror: boolean
  message: string
  data: {
    name: string
    email: string
    token: string
  }
}

export interface RegisterResponse {
  status: number
  iserror: boolean
  message: string
  data: {
    name: string
    email: string
  }
}

export const authApi = {
  login(payload: LoginPayload) {
    return apiClient.post<LoginResponse>('/api/v1/auth/login', payload)
  },
  register(payload: FormData) {
    // Use FormData for file upload (multipart/form-data)
    return apiClient.post<RegisterResponse>('/api/v1/auth/register', payload, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}
