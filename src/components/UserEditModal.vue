<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import { type User, usersApi, type UpdateUserPayload } from '@/api/users'

const props = defineProps<{
  isOpen: boolean
  user: User | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'updated'): void
}>()

// Lock body scroll when modal is open
watch(() => props.isOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
}, { immediate: true })
onUnmounted(() => { document.body.style.overflow = '' })

const formData = ref<UpdateUserPayload>({
  first_name: '',
  last_name: '',
  gender: '',
  date_of_birth: '',
  email: '',
  phone: '',
  address: ''
})
const loading = ref(false)
const error = ref<string | null>(null)
const errors = ref<Record<string, string>>({})

watch(() => props.user, (newUser) => {
  if (newUser) {
    // Check for separate first_name/last_name first, then fall back to splitting name
    let firstName = ''
    let lastName = ''
    
    if (newUser.first_name) {
      firstName = newUser.first_name
      lastName = newUser.last_name || ''
    } else if (newUser.name) {
      const nameParts = newUser.name.split(' ')
      firstName = nameParts[0] || ''
      lastName = nameParts.slice(1).join(' ') || ''
    }
    
    // Format date for input (YYYY-MM-DD)
    let dateForInput = ''
    if (newUser.date_of_birth) {
      const date = new Date(newUser.date_of_birth)
      const isoStr = date.toISOString()
      dateForInput = isoStr.split('T')[0] || ''
    }

    formData.value = {
      first_name: firstName,
      last_name: lastName,
      gender: newUser.gender || '',
      date_of_birth: dateForInput,
      email: newUser.email || '',
      phone: newUser.phone || '',
      address: newUser.address || ''
    }
  } else {
    formData.value = {
      first_name: '',
      last_name: '',
      gender: '',
      date_of_birth: '',
      email: '',
      phone: '',
      address: ''
    }
  }
  errors.value = {}
  error.value = null
})

function validate() {
  errors.value = {}
  let isValid = true

  if (!formData.value.first_name) {
    errors.value.first_name = 'Nama depan wajib diisi'
    isValid = false
  }

  if (!formData.value.last_name) {
    errors.value.last_name = 'Nama belakang wajib diisi'
    isValid = false
  }

  if (formData.value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
    errors.value.email = 'Format email tidak valid'
    isValid = false
  }

  return isValid
}

async function handleSubmit() {
  if (!validate()) return
  if (!props.user?._id) return

  loading.value = true
  error.value = null
  
  try {
    // Convert date to ISO format for API
    const dateOfBirth = formData.value.date_of_birth 
      ? new Date(formData.value.date_of_birth).toISOString()
      : ''

    const payload: UpdateUserPayload = {
      ...formData.value,
      date_of_birth: dateOfBirth
    }

    await usersApi.updateUser(props.user._id, payload)
    emit('updated')
    emit('close')
  } catch (err: any) {
    console.error(err)
    if (err.response?.data?.message) {
      error.value = err.response.data.message
    } else if (err.response?.data?.err_message_en) {
      error.value = err.response.data.err_message_en
    } else {
      error.value = 'Failed to update user'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
     <div class="fixed inset-0 bg-black/50 animate-fade-in" @click="emit('close')"></div>

     <div class="relative w-full sm:max-w-xl bg-white sm:rounded-2xl shadow-[0_-4px_24px_-4px_rgba(0,0,0,0.1)] sm:shadow-2xl overflow-hidden h-[85vh] sm:h-auto sm:max-h-[90vh] overflow-y-auto animate-slide-up rounded-t-3xl ring-1 ring-black/5">
        <!-- Header -->
        <div class="flex justify-between items-center px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
            <h3 class="text-xl font-bold text-gray-900">Edit Data User</h3>
            <button @click="emit('close')" class="text-gray-400 hover:text-gray-600 transition-colors">
                <div class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                   <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                   </svg>
                </div>
            </button>
        </div>

        <div class="p-6">
            <form @submit.prevent="handleSubmit" class="space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <!-- First Name -->
                <div>
                  <label class="block text-xs font-bold text-gray-700 mb-1">Nama Depan</label>
                  <input 
                    v-model="formData.first_name" 
                    type="text" 
                    placeholder="Nama depan"
                    class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-orange focus:ring-brand-orange transition-colors"
                  >
                  <span v-if="errors.first_name" class="text-xs text-red-500 mt-1 block">{{ errors.first_name }}</span>
                </div>
                
                <!-- Last Name -->
                <div>
                  <label class="block text-xs font-bold text-gray-700 mb-1">Nama Belakang</label>
                  <input 
                    v-model="formData.last_name" 
                    type="text" 
                    placeholder="Nama belakang"
                    class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-orange focus:ring-brand-orange transition-colors"
                  >
                  <span v-if="errors.last_name" class="text-xs text-red-500 mt-1 block">{{ errors.last_name }}</span>
                </div>

                <!-- Gender -->
                <div>
                  <label class="block text-xs font-bold text-gray-700 mb-1">Jenis Kelamin</label>
                   <div class="relative">
                      <select 
                        v-model="formData.gender" 
                        class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm appearance-none focus:border-brand-orange focus:ring-brand-orange bg-white transition-colors"
                      >
                        <option value="">Pilih jenis kelamin</option>
                        <option value="male">Laki-laki</option>
                        <option value="female">Perempuan</option>
                      </select>
                       <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                           <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                       </div>
                   </div>
                </div>

                <!-- Date of Birth -->
                <div>
                  <label class="block text-xs font-bold text-gray-700 mb-1">Tanggal Lahir</label>
                  <input 
                    v-model="formData.date_of_birth" 
                    type="date" 
                    class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-orange focus:ring-brand-orange transition-colors"
                  >
                </div>

                <!-- Email -->
                <div class="sm:col-span-2">
                  <label class="block text-xs font-bold text-gray-700 mb-1">Email</label>
                  <input 
                    v-model="formData.email" 
                    type="email" 
                    placeholder="email@contoh.com"
                    class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-orange focus:ring-brand-orange transition-colors"
                  >
                  <span v-if="errors.email" class="text-xs text-red-500 mt-1 block">{{ errors.email }}</span>
                </div>
                
                <!-- Phone Number -->
                <div class="sm:col-span-2">
                  <label class="block text-xs font-bold text-gray-700 mb-1">No. Handphone</label>
                  <input 
                    v-model="formData.phone" 
                    type="tel" 
                    placeholder="Nomor handphone"
                    class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-orange focus:ring-brand-orange transition-colors"
                  >
                </div>

                <!-- Address -->
                <div class="sm:col-span-2">
                  <label class="block text-xs font-bold text-gray-700 mb-1">Alamat</label>
                  <textarea 
                    v-model="formData.address" 
                    rows="3" 
                    placeholder="Alamat lengkap"
                    class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-orange focus:ring-brand-orange transition-colors"
                  ></textarea>
                </div>
              </div>

              <div v-if="error" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100 flex items-center">
                 <svg class="h-4 w-4 mr-2 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                 </svg>
                 {{ error }}
              </div>

              <div class="flex justify-end pt-4 gap-3">
                <button 
                  type="button" 
                  @click="emit('close')"
                  class="px-5 py-2.5 rounded-lg text-sm font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  :disabled="loading"
                  class="px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-brand-orange shadow-lg shadow-orange-100 hover:bg-brand-orange-hover focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 disabled:opacity-70 transition-transform active:scale-95"
                >
                  <span v-if="loading">Menyimpan...</span>
                  <span v-else>Simpan Perubahan</span>
                </button>
              </div>
            </form>
        </div>
     </div>
  </div>
</template>
