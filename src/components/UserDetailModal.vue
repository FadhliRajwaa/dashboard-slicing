<script setup lang="ts">
import { computed, watch, onUnmounted } from 'vue'
import type { User } from '@/api/users'

const props = defineProps<{
  isOpen: boolean
  user: User | null
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

// Lock body scroll when modal is open
watch(() => props.isOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
}, { immediate: true })
onUnmounted(() => { document.body.style.overflow = '' })

// Helper to get photo source
const photoSrc = computed(() => {
  if (!props.user?.photo) return null
  if (props.user.photo.startsWith('data:')) return props.user.photo
  return `data:image/png;base64,${props.user.photo}`
})

// Computed names - check for separate fields first, then split 'name'
const firstName = computed(() => {
  if (!props.user) return '-'
  if (props.user.first_name) return props.user.first_name
  return props.user.name?.split(' ')[0] || '-'
})

const lastName = computed(() => {
  if (!props.user) return '-'
  if (props.user.last_name) return props.user.last_name
  const parts = props.user.name?.split(' ')
  return parts && parts.length > 1 ? parts.slice(1).join(' ') : '-'
})

const genderDisplay = computed(() => {
  if (!props.user?.gender) return '-'
  return props.user.gender === 'male' ? 'Laki-laki' : props.user.gender === 'female' ? 'Perempuan' : props.user.gender
})

function formatDate(dateStr: string | undefined) {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6">
    <!-- Overlay -->
    <div class="fixed inset-0 bg-black/50 animate-fade-in" @click="emit('close')"></div>

    <!-- Modal Content -->
    <!-- Modal Content: Rounded top only on mobile, fully rounded on desktop -->
    <div class="relative w-full sm:max-w-lg bg-white sm:rounded-2xl shadow-[0_-4px_24px_-4px_rgba(0,0,0,0.1)] sm:shadow-2xl overflow-hidden h-[85vh] sm:h-auto sm:max-h-[90vh] overflow-y-auto animate-slide-up rounded-t-3xl ring-1 ring-black/5">
      <!-- Header -->
      <div class="sticky top-0 z-10 flex justify-between items-center px-5 py-4 bg-white border-b border-gray-100">
          <h3 class="text-lg font-bold text-gray-900">Lihat User</h3>
          <button @click="emit('close')" class="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white hover:bg-brand-orange-hover transition-colors">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
          </button>
      </div>

      <!-- Body -->
      <div class="p-5 sm:p-6">
        <div v-if="loading" class="animate-pulse flex flex-col items-center space-y-4 py-8">
           <div class="h-20 w-20 rounded-full bg-gray-200"></div>
           <div class="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
        
        <div v-else-if="user" class="flex flex-col items-center">
            <!-- Profile Photo -->
            <div class="mb-4 text-center">
                <p class="text-xs font-semibold text-gray-500 mb-2">Foto Profil</p>
                <div class="h-24 w-24 sm:h-28 sm:w-28 rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto ring-2 ring-gray-100">
                    <img 
                        v-if="photoSrc"
                        :src="photoSrc" 
                        alt="Profile" 
                        class="h-full w-full object-cover"
                    />
                    <div v-else class="h-full w-full bg-gray-200 flex items-center justify-center text-gray-400 font-bold text-2xl sm:text-3xl">
                        {{ user.name?.charAt(0) || '?' }}
                    </div>
                </div>
            </div>

            <!-- Details Grid -->
            <div class="w-full grid grid-cols-2 gap-x-4 gap-y-4 mt-4">
                <div class="bg-gray-50 p-3 rounded-lg">
                   <label class="block text-xs font-bold text-gray-500 mb-0.5">Nama Depan</label>
                   <p class="text-gray-800 text-sm font-medium">{{ firstName }}</p>
                </div>
                <div class="bg-gray-50 p-3 rounded-lg">
                   <label class="block text-xs font-bold text-gray-500 mb-0.5">Nama Belakang</label>
                   <p class="text-gray-800 text-sm font-medium">{{ lastName }}</p>
                </div>
                <div class="bg-gray-50 p-3 rounded-lg">
                   <label class="block text-xs font-bold text-gray-500 mb-0.5">Jenis Kelamin</label>
                   <p class="text-gray-800 text-sm font-medium">{{ genderDisplay }}</p>
                </div>
                <div class="bg-gray-50 p-3 rounded-lg">
                   <label class="block text-xs font-bold text-gray-500 mb-0.5">Tanggal Lahir</label>
                   <p class="text-gray-800 text-sm font-medium">{{ formatDate(user.date_of_birth) }}</p>
                </div>
                <div class="col-span-2 bg-gray-50 p-3 rounded-lg">
                   <label class="block text-xs font-bold text-gray-500 mb-0.5">Email</label>
                   <p class="text-gray-800 text-sm font-medium break-all">{{ user.email || '-' }}</p>
                </div>
                <div class="col-span-2 bg-gray-50 p-3 rounded-lg">
                   <label class="block text-xs font-bold text-gray-500 mb-0.5">No. Handphone</label>
                   <p class="text-gray-800 text-sm font-medium">{{ user.phone || '-' }}</p>
                </div>
                <div class="col-span-2 bg-gray-50 p-3 rounded-lg">
                   <label class="block text-xs font-bold text-gray-500 mb-0.5">Alamat</label>
                   <p class="text-gray-800 text-sm font-medium">{{ user.address || '-' }}</p>
                </div>
            </div>

            <!-- Close Button -->
             <div class="w-full mt-6">
               <button 
                class="w-full bg-brand-orange text-white font-bold py-3 rounded-lg shadow-md hover:bg-brand-orange-hover transition-colors active:scale-[0.98]"
                @click="emit('close')"
               >
                 Tutup
               </button>
             </div>
        </div>
        
        <div v-else class="text-center py-8 text-gray-500">
            User tidak ditemukan.
        </div>
      </div>
    </div>
  </div>
</template>
