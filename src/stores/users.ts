import { defineStore } from 'pinia'
import { ref } from 'vue'
import { usersApi, type User } from '@/api/users'

export const useUsersStore = defineStore('users', () => {
  const users = ref<User[]>([])
  const selectedUser = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchUsers(offset: number = 0, limit: number = 20) {
    loading.value = true
    error.value = null
    try {
      const response = await usersApi.getUsers(offset, limit)
      // API returns { status, iserror, message, data: User[] }
      users.value = response.data.data || [] 
    } catch (err: any) {
      error.value = err.response?.data?.message || err.response?.data?.err_message_en || err.message || 'Failed to fetch users'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  async function fetchUserDetail(id: string) {
    loading.value = true
    error.value = null
    try {
      const response = await usersApi.getUserDetail(id)
      // API returns { status, iserror, message, data: User }
      selectedUser.value = response.data.data
    } catch (err: any) {
      error.value = err.response?.data?.message || err.response?.data?.err_message_en || err.message || 'Failed to fetch user detail'
      console.error(err)
    } finally {
      loading.value = false
    }
  }
    
  function clearSelectedUser() {
    selectedUser.value = null
  }

  return {
    users,
    selectedUser,
    loading,
    error,
    fetchUsers,
    fetchUserDetail,
    clearSelectedUser
  }
})
