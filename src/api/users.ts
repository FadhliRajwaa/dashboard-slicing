import apiClient from './http'

export interface User {
  _id: string
  name: string
  first_name?: string // API might return this separately
  last_name?: string  // API might return this separately
  gender: string
  date_of_birth: string
  email?: string
  phone?: string
  address?: string
  photo?: string // Base64 encoded image
}

export interface UserListResponse {
  status: number
  iserror: boolean
  message: string
  data: User[]
}

export interface UserDetailResponse {
  status: number
  iserror: boolean
  message: string
  data: User
}

export interface UpdateUserPayload {
  first_name: string
  last_name: string
  gender: string
  date_of_birth: string
  email: string
  phone: string
  address: string
}

export const usersApi = {
  getUsers(offset: number = 0, limit: number = 10) {
    return apiClient.get<UserListResponse>('/api/v1/admin', {
      params: { offset, limit }
    })
  },
  getUserDetail(id: string) {
    return apiClient.get<UserDetailResponse>(`/api/v1/admin/${id}`)
  },
  updateUser(id: string, data: UpdateUserPayload) {
    return apiClient.put(`/api/v1/admin/${id}/update`, data)
  },
  deleteUser(id: string) {
    return apiClient.delete(`/api/v1/admin/${id}/delete`)
  }
}
