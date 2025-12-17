<script setup lang="ts">
import type { User } from '@/api/users'

defineProps<{
  users: User[]
  loading: boolean
  currentPage: number
  pageSize: number
}>()

const emit = defineEmits<{
  (e: 'view', user: User): void
  (e: 'edit', user: User): void
  (e: 'page-change', page: number): void
}>()

// Helper to format date
function formatDate(dateStr: string) {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>

<template>
  <div class="overflow-hidden">
    <!-- Mobile Card Layout -->
    <div class="block sm:hidden space-y-4 p-4">
        <div v-if="loading" v-for="i in 3" :key="i" class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 animate-pulse">
            <div class="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div class="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div class="h-3 bg-gray-200 rounded w-1/4"></div>
        </div>
        <div v-else-if="users.length === 0" class="text-center py-8 text-gray-500 bg-white rounded-xl border border-gray-100">
             <p>No users found</p>
        </div>
        <div 
          v-else 
          v-for="(user, index) in users" 
          :key="user._id" 
          class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3 stagger-item"
          :style="{ animationDelay: `${index * 0.05}s` }"
        >
            <div class="flex justify-between items-start">
                <div>
                   <p class="text-xs text-gray-400 font-mono mb-1">#{{ user._id.slice(-5).toUpperCase() }}</p>
                   <h3 class="font-bold text-gray-900">{{ user.name }}</h3>
                   <p class="text-xs text-gray-500 mt-1">{{ formatDate(user.date_of_birth) }}</p>
                </div>
                <span class="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700 border border-green-100">
                  Registered
                </span>
            </div>
            
            <div class="pt-3 border-t border-gray-50 flex gap-2 mt-1">
                <button 
                  @click="emit('view', user)"
                  class="flex-1 flex items-center justify-center px-3 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <svg class="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                  Lihat
                </button>
                <button 
                  @click="emit('edit', user)"
                  class="flex-1 flex items-center justify-center px-3 py-2 bg-brand-orange text-white text-sm font-medium rounded-lg shadow-sm shadow-orange-200 hover:bg-brand-orange-hover transition-colors"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                  Edit
                </button>
            </div>
        </div>
    </div>

    <!-- Desktop Table Layout -->
    <table class="hidden sm:table min-w-full">
      <thead class="bg-gray-50 border-b border-gray-100">
        <tr>
          <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider hidden sm:table-cell">
            Account ID
          </th>
          <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
            Name
          </th>
          <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider hidden md:table-cell">
            Date
          </th>
          <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
            Status
          </th>
          <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
            Action
          </th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-100">
        <tr v-if="loading" v-for="i in 5" :key="i">
          <td colspan="5" class="px-6 py-4 whitespace-nowrap">
            <div class="animate-pulse flex space-x-4">
               <div class="flex-1 space-y-2 py-1">
                 <div class="h-4 bg-gray-100 rounded w-3/4"></div>
               </div>
            </div>
          </td>
        </tr>
        <tr v-else-if="users.length === 0">
           <td colspan="5" class="px-6 py-8 text-center text-gray-500">
             <div class="flex flex-col items-center justify-center">
                <svg class="h-12 w-12 text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <p>No users found</p>
             </div>
           </td>
        </tr>
        <tr 
            v-else 
            v-for="(user, index) in users" 
            :key="user._id" 
            class="stagger-item hover:bg-gray-50 even:bg-[#FFF5F0]"
            :style="{ animationDelay: `${index * 0.05}s` }"
        >
          <td class="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
            <div class="text-sm text-gray-900 font-medium">
              #{{ user._id.slice(-5).toUpperCase() }}
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm font-semibold text-gray-800">
              {{ user.name }}
            </div>
            <!-- Mobile ID fallback -->
            <div class="sm:hidden text-xs text-gray-400 mt-0.5">
              #{{ user._id.slice(-5).toUpperCase() }}
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap hidden md:table-cell">
            <div class="text-sm text-gray-500">
              {{ formatDate(user.date_of_birth) }}
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="badge inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Registered
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
            <div class="flex items-center gap-4">
                <button 
                  @click="emit('view', user)"
                  class="flex items-center text-brand-orange hover:text-brand-orange-hover transition-colors group"
                >
                  <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                  <span class="group-hover:underline">Lihat</span>
                </button>
                <button 
                  @click="emit('edit', user)"
                  class="flex items-center text-brand-orange hover:text-brand-orange-hover transition-colors group"
                >
                  <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                  <span class="group-hover:underline">Edit</span>
                </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Pagination -->
    <div class="bg-white px-4 py-3 border-t border-gray-100 flex items-center justify-between sm:px-6">
        <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
                <p class="text-sm text-gray-700">
                    Showing
                    <span class="font-medium">{{ (currentPage - 1) * pageSize + 1 }}</span>
                    to
                    <span class="font-medium">{{ (currentPage - 1) * pageSize + users.length }}</span>
                    users
                </p>
            </div>
            <div>
                <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button 
                      @click="emit('page-change', currentPage - 1)"
                      :disabled="currentPage === 1"
                      class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span class="sr-only">Previous</span>
                        <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                    </button>
                    <!-- Current Page Indicator -->
                    <button 
                      disabled
                      aria-current="page" 
                      class="z-10 bg-brand-orange border-brand-orange text-white relative inline-flex items-center px-4 py-2 border text-sm font-medium"
                    >
                        {{ currentPage }}
                    </button>
                    <!-- Next Button -->
                    <button 
                      @click="emit('page-change', currentPage + 1)"
                      :disabled="users.length < pageSize"
                      class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span class="sr-only">Next</span>
                        <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                        </svg>
                    </button>
                </nav>
            </div>
        </div>
        <!-- Mobile Pagination -->
        <div class="flex items-center justify-between sm:hidden w-full">
            <button 
               @click="emit('page-change', currentPage - 1)"
               :disabled="currentPage === 1"
               class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <span class="text-sm text-gray-700">Page {{ currentPage }}</span>
            <button 
               @click="emit('page-change', currentPage + 1)"
               :disabled="users.length < pageSize"
               class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
        </div>
    </div>
  </div>
</template>
