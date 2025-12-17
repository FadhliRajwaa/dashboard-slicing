<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUsersStore } from '@/stores/users'
import type { User } from '@/api/users'
import LoginModal from '@/components/LoginModal.vue'
import RegisterModal from '@/components/RegisterModal.vue'
import UserTable from '@/components/UserTable.vue'
import UserDetailModal from '@/components/UserDetailModal.vue'
import UserEditModal from '@/components/UserEditModal.vue'
import Sidebar from '@/components/Sidebar.vue'

const authStore = useAuthStore()
const usersStore = useUsersStore()
const showLoginModal = ref(false)
const showRegisterModal = ref(false)
const showDetailModal = ref(false)
const showEditModal = ref(false)
const isSidebarOpen = ref(false)

onMounted(() => {
  if (!authStore.isAuthenticated) {
    showLoginModal.value = true
  } else {
    loadUsers()
  }
})

function onLoginSuccess() {
  showLoginModal.value = false
  loadUsers()
}

function onRegisterSuccess() {
  showRegisterModal.value = false
  loadUsers()
  // Optionally show a success message
}

function switchToRegister() {
  showLoginModal.value = false
  showRegisterModal.value = true
}

function switchToLogin() {
  showRegisterModal.value = false
  showLoginModal.value = true
}

function handleLogout() {
  authStore.logout()
  showLoginModal.value = true
}

function handleViewUser(user: User) {
  usersStore.fetchUserDetail(user._id) // Use _id
  showDetailModal.value = true
}

function handleEditUser(user: User) {
  usersStore.fetchUserDetail(user._id) // Use _id
  showEditModal.value = true
}

function handleUserUpdated() {
  loadUsers()
}

// Pagination
const currentPage = ref(1)
const pageSize = ref(10) // 20 default in store, making it 10 for UI consistency

function loadUsers() {
  const offset = (currentPage.value - 1) * pageSize.value
  usersStore.fetchUsers(offset, pageSize.value)
}

function handlePageChange(newPage: number) {
  if (newPage < 1) return
  // Prevent going to next page if we surely know there are no more items (users < limit) 
  // though basic protection is in UserTable Next button disable logic.
  currentPage.value = newPage
  loadUsers()
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex font-sans text-gray-800">
    <!-- Sidebar -->
    <Sidebar v-if="authStore.isAuthenticated" :is-open="isSidebarOpen" />

    <!-- Overlay for mobile sidebar -->
    <div 
        v-if="isSidebarOpen && authStore.isAuthenticated" 
        class="fixed inset-0 z-30 bg-black opacity-50 lg:hidden"
        @click="isSidebarOpen = false"
    ></div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-h-screen transition-all duration-300">
        <!-- Top Header -->
        <header v-if="authStore.isAuthenticated" class="bg-white px-6 py-4 flex justify-between items-center shadow-sm lg:shadow-none">
            <div class="flex items-center">
                <button @click="isSidebarOpen = !isSidebarOpen" class="lg:hidden mr-4 text-gray-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </button>
                <h2 class="text-xl font-bold text-gray-800">User Aktif</h2>
            </div>
            
            <div class="flex items-center gap-4">
                 <!-- User Profile / Logout Dropdown could go here -->
                 <button 
                  @click="handleLogout"
                  class="text-sm text-red-500 font-medium hover:text-red-700 transition"
                >
                  Logout
                </button>
            </div>
        </header>

        <!-- Page Content -->
        <main v-if="authStore.isAuthenticated" class="flex-1 p-4 sm:p-6 overflow-x-hidden">
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                 <!-- Toolbar -->
                 <div class="p-4 sm:p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                     <div class="relative w-full md:w-64">
                         <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                             <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                             </svg>
                         </span>
                         <input type="text" placeholder="Search user..." class="pl-10 block w-full rounded-lg border-gray-200 bg-gray-50 focus:border-brand-orange focus:ring-brand-orange sm:text-sm py-2 px-4 transition-colors">
                     </div>

                     <button 
                        @click="switchToRegister" 
                        class="inline-flex items-center px-4 py-2 bg-brand-orange text-white text-sm font-medium rounded-lg shadow-sm hover:bg-brand-orange-hover focus:outline-none transition-colors"
                     >
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                        Tambah User
                     </button>
                 </div>

                 <!-- Table -->
                 <div class="overflow-x-auto">
                    <div v-if="usersStore.error" class="p-4 m-4 bg-red-50 text-red-700 rounded-md border border-red-200">
                        {{ usersStore.error }}
                    </div>
                    <UserTable 
                        :users="usersStore.users" 
                        :loading="usersStore.loading"
                        :current-page="currentPage"
                        :page-size="pageSize"
                        @view="handleViewUser"
                        @edit="handleEditUser"
                        @page-change="handlePageChange"
                    />
                 </div>
            </div>
        </main>
    </div>

    <!-- Full Screen Login/Register Pages (Modals) -->
    <LoginModal 
      :is-open="showLoginModal" 
      @success="onLoginSuccess" 
      @switch-to-register="switchToRegister"
    />
    
    <RegisterModal 
      :is-open="showRegisterModal" 
      @success="onRegisterSuccess" 
      @switch-to-login="showRegisterModal = false"
      @close="showRegisterModal = false"
    />
    
    <!-- Detail Modal -->
    <UserDetailModal 
      :is-open="showDetailModal" 
      :user="usersStore.selectedUser"
      :loading="usersStore.loading && !usersStore.selectedUser"
      @close="showDetailModal = false"
    />

    <!-- Edit Modal -->
    <UserEditModal
      :is-open="showEditModal"
      :user="usersStore.selectedUser"
      @close="showEditModal = false"
      @updated="handleUserUpdated"
    />
  </div>
</template>
