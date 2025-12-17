import { defineStore } from 'pinia'
import { ref } from 'vue'
import apiClient from '@/api/http'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const isAuthenticated = ref<boolean>(!!token.value)

  function setToken(newToken: string) {
    token.value = newToken
    isAuthenticated.value = true
    localStorage.setItem('token', newToken)
  }

  function logout() {
    token.value = null
    isAuthenticated.value = false
    localStorage.removeItem('token')
  }

  // Minimal login action - assuming the API endpoints will be defined later or used directly
  // The actual implementation details depend on the specific login endpoint response structure.
  
  return {
    token,
    isAuthenticated,
    setToken,
    logout
  }
})
