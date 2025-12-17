<script setup lang="ts">
import { ref } from 'vue'

import { authApi } from '@/api/auth'
import CryptoJS from 'crypto-js'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'success'): void
  (e: 'switchToLogin'): void
}>()

// Form Data
const formData = ref({
  first_name: '',
  last_name: '',
  gender: '',
  date_of_birth: '',
  email: '',
  phone: '', // API uses "phone" not "phone_number"
  address: '',
  password: '',
  confirm_password: ''
})
const photoFile = ref<File | null>(null)
const photoPreview = ref<string | null>(null)

// State
const loading = ref(false)
const error = ref<string | null>(null)
const errors = ref<Record<string, string>>({})

// Validation
function validate(): boolean {
  errors.value = {}
  let isValid = true

  // First Name - Required
  if (!formData.value.first_name.trim()) {
    errors.value.first_name = 'First Name is required'
    isValid = false
  }

  // Last Name - Required
  if (!formData.value.last_name.trim()) {
    errors.value.last_name = 'Last Name is required'
    isValid = false
  }

  // Gender - Required
  if (!formData.value.gender) {
    errors.value.gender = 'Gender is required'
    isValid = false
  }

  // Date of Birth - Required
  if (!formData.value.date_of_birth) {
    errors.value.date_of_birth = 'Date of Birth is required'
    isValid = false
  }

  // Email - Required + Format
  if (!formData.value.email.trim()) {
    errors.value.email = 'Email is required'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
    errors.value.email = 'Must be a valid email format'
    isValid = false
  }

  // Phone Number - Required
  if (!formData.value.phone.trim()) {
    errors.value.phone = 'Phone Number is required'
    isValid = false
  }

  // Address - Required
  if (!formData.value.address.trim()) {
    errors.value.address = 'Address is required'
    isValid = false
  }

  // Photo Profile - Required, Max 5MB, JPG/JPEG
  if (!photoFile.value) {
    errors.value.photo = 'Photo Profile is required'
    isValid = false
  } else {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png']
    if (!allowedTypes.includes(photoFile.value.type)) {
      errors.value.photo = 'Photo must be JPG/JPEG/PNG format'
      isValid = false
    }
    if (photoFile.value.size > 5 * 1024 * 1024) {
      errors.value.photo = 'Photo must be less than 5MB'
      isValid = false
    }
  }

  // Password - Required, Min 8 chars, Must have alphabet and number, Min 1 capital letter
  if (!formData.value.password) {
    errors.value.password = 'Password is required'
    isValid = false
  } else {
    if (formData.value.password.length < 8) {
      errors.value.password = 'Password must be at least 8 characters'
      isValid = false
    } else if (!/[a-z]/.test(formData.value.password)) {
      errors.value.password = 'Password must contain a lowercase letter'
      isValid = false
    } else if (!/[A-Z]/.test(formData.value.password)) {
      errors.value.password = 'Password must contain an uppercase letter'
      isValid = false
    } else if (!/[0-9]/.test(formData.value.password)) {
      errors.value.password = 'Password must contain a number'
      isValid = false
    }
  }

  // Confirm Password - Required, Same as Password
  if (!formData.value.confirm_password) {
    errors.value.confirm_password = 'Confirm Password is required'
    isValid = false
  } else if (formData.value.confirm_password !== formData.value.password) {
    errors.value.confirm_password = 'Passwords do not match'
    isValid = false
  }

  return isValid
}

function handlePhotoChange(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    photoFile.value = target.files[0]
    photoPreview.value = URL.createObjectURL(target.files[0])
  }
}

async function handleSubmit() {
  if (!validate()) return

  loading.value = true
  error.value = null

  try {
    const encryptedPassword = CryptoJS.SHA256(formData.value.password).toString()

    // Convert date to ISO string format as required by API
    const dateOfBirth = new Date(formData.value.date_of_birth).toISOString()

    const payload = new FormData()
    payload.append('first_name', formData.value.first_name)
    payload.append('last_name', formData.value.last_name)
    payload.append('gender', formData.value.gender)
    payload.append('date_of_birth', dateOfBirth)
    payload.append('email', formData.value.email)
    payload.append('phone', formData.value.phone) // API uses "phone"
    payload.append('address', formData.value.address)
    payload.append('password', encryptedPassword)
    if (photoFile.value) {
      payload.append('photo', photoFile.value) // API uses "photo"
    }

    const response = await authApi.register(payload)
    
    if (response.data && !response.data.iserror) {
      emit('success')
    } else {
      error.value = response.data?.message || 'Registration failed'
    }
  } catch (err: any) {
    if (err.response?.data?.message) {
      error.value = err.response.data.message
    } else if (err.response?.data?.err_message_en) {
      error.value = err.response.data.err_message_en
    } else {
      error.value = 'Registration failed. Please try again.'
    }
  } finally {
    loading.value = false
  }
}

const photoInput = ref<HTMLInputElement | null>(null)

import { watch, onUnmounted } from 'vue'

watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}, { immediate: true })

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex bg-white font-sans h-screen overflow-hidden">
    <!-- Left Side - Blue Background with Graphic -->
    <div class="hidden lg:flex w-1/3 bg-brand-blue relative flex-col items-center justify-center p-8">
        <!-- Decorative Elements -->
        <div class="absolute inset-0 opacity-20 pointer-events-none">
            <!-- Simulated Network/Node graphic -->
            <svg class="w-full h-full" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
                <circle cx="50" cy="50" r="10" stroke="white" stroke-width="2" fill="none" />
                <circle cx="150" cy="80" r="15" stroke="white" stroke-width="2" fill="none" />
                <circle cx="100" cy="150" r="20" stroke="white" stroke-width="2" fill="none" />
                <line x1="50" y1="50" x2="150" y2="80" stroke="white" stroke-width="1" />
                <line x1="150" y1="80" x2="100" y2="150" stroke="white" stroke-width="1" />
                <line x1="100" y1="150" x2="50" y2="50" stroke="white" stroke-width="1" />
            </svg>
        </div>
        <div class="relative z-10 text-white text-center">
            <h1 class="text-4xl font-bold tracking-widest uppercase">BULLION</h1>
            <p class="text-sm tracking-widest opacity-80">ECOSYSTEM</p>
        </div>
    </div>

    <!-- Right Side - Register Form -->
    <div class="w-full lg:w-2/3 h-full overflow-y-auto bg-white scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
      <div class="flex flex-col min-h-full">
        <!-- Close Button Header (Mobile/Desktop) -->
        <div class="sticky top-0 z-20 bg-white/90 backdrop-blur-sm px-6 py-4 flex justify-between items-center border-b border-gray-100 lg:border-none">
             <h2 class="text-xl md:text-2xl font-bold text-gray-900">Tambah User Baru</h2>
              <button @click="emit('close')" class="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
        </div>

        <!-- Form Container -->
        <div class="flex-1 flex flex-col w-full px-4 sm:px-12 md:px-20 lg:px-24 pb-safe">
            <div class="w-full max-w-2xl mx-auto py-6">

        <form @submit.prevent="handleSubmit" class="space-y-4">
           <!-- Names -->
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                   <label class="block text-xs font-bold text-gray-700 mb-1">Nama Depan</label>
                   <input v-model="formData.first_name" type="text" placeholder="Nama depan" class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-blue focus:ring-brand-blue">
                   <span v-if="errors.first_name" class="text-xs text-red-500 mt-1">{{ errors.first_name }}</span>
               </div>
               <div>
                   <label class="block text-xs font-bold text-gray-700 mb-1">Nama Belakang</label>
                   <input v-model="formData.last_name" type="text" placeholder="Nama belakang" class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-blue focus:ring-brand-blue">
                   <span v-if="errors.last_name" class="text-xs text-red-500 mt-1">{{ errors.last_name }}</span>
               </div>
           </div>

           <!-- Gender & DOB -->
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                   <label class="block text-xs font-bold text-gray-700 mb-1">Jenis Kelamin</label>
                   <div class="relative">
                       <select v-model="formData.gender" class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm appearance-none focus:border-brand-blue focus:ring-brand-blue bg-white">
                           <option value="">Pilih jenis kelamin</option>
                           <option value="male">Laki-laki</option>
                           <option value="female">Perempuan</option>
                       </select>
                       <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                           <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                       </div>
                   </div>
                   <span v-if="errors.gender" class="text-xs text-red-500 mt-1">{{ errors.gender }}</span>
               </div>
               <div>
                   <label class="block text-xs font-bold text-gray-700 mb-1">Tanggal Lahir</label>
                   <input v-model="formData.date_of_birth" type="date" class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-blue focus:ring-brand-blue">
                   <span v-if="errors.date_of_birth" class="text-xs text-red-500 mt-1">{{ errors.date_of_birth }}</span>
               </div>
           </div>

           <!-- Email & Phone (Grid) -->
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                   <label class="block text-xs font-bold text-gray-700 mb-1">Email</label>
                   <input v-model="formData.email" type="email" placeholder="email@contoh.com" class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-blue focus:ring-brand-blue">
                   <span v-if="errors.email" class="text-xs text-red-500 mt-1">{{ errors.email }}</span>
               </div>
               <div>
                   <label class="block text-xs font-bold text-gray-700 mb-1">No. Handphone</label>
                   <input v-model="formData.phone" type="tel" placeholder="08..." class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-blue focus:ring-brand-blue">
                   <span v-if="errors.phone" class="text-xs text-red-500 mt-1">{{ errors.phone }}</span>
               </div>
           </div>

           <!-- Address -->
           <div>
               <label class="block text-xs font-bold text-gray-700 mb-1">Alamat</label>
               <textarea v-model="formData.address" placeholder="Alamat lengkap" rows="2" class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-blue focus:ring-brand-blue"></textarea>
               <span v-if="errors.address" class="text-xs text-red-500 mt-1">{{ errors.address }}</span>
           </div>

           <!-- Passwords -->
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                   <label class="block text-xs font-bold text-gray-700 mb-1">Password</label>
                   <input v-model="formData.password" type="password" placeholder="Password" class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-blue focus:ring-brand-blue">
                   <span v-if="errors.password" class="text-xs text-red-500 mt-1">{{ errors.password }}</span>
               </div>
               <div>
                   <label class="block text-xs font-bold text-gray-700 mb-1">Konfirmasi Password</label>
                   <input v-model="formData.confirm_password" type="password" placeholder="Ulangi password" class="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-blue focus:ring-brand-blue">
                   <span v-if="errors.confirm_password" class="text-xs text-red-500 mt-1">{{ errors.confirm_password }}</span>
               </div>
           </div>

           <!-- Photo -->
           <div>
               <label class="block text-xs font-bold text-gray-700 mb-1">Foto Profil</label>
               <div 
                  class="flex items-center justify-center px-6 py-4 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer hover:border-brand-blue transition-colors bg-gray-50"
                  @click="photoInput?.click()"
               >
                 <div class="space-y-1 text-center flex flex-col items-center">
                   <div v-if="photoPreview" class="h-16 w-16 rounded-full overflow-hidden mb-1">
                       <img :src="photoPreview" class="h-full w-full object-cover">
                   </div>
                   <svg v-else class="h-8 w-8 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                     <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                   </svg>
                   <div class="text-xs text-gray-600">
                     <span class="font-medium text-brand-blue hover:text-brand-blue-hover">Upload Foto</span>
                   </div>
                 </div>
               </div>
               <input ref="photoInput" type="file" accept="image/*" class="hidden" @change="handlePhotoChange">
               <span v-if="errors.photo" class="text-xs text-red-500 mt-1 block">{{ errors.photo }}</span>
           </div>

           <!-- Error Msg -->
           <div v-if="error" class="bg-red-50 text-red-600 p-2 rounded-lg text-xs border border-red-100">
               {{ error }}
           </div>

           <!-- Submit -->
           <div class="pt-2">
               <button 
                  type="submit" 
                  :disabled="loading"
                  class="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-brand-blue hover:bg-brand-blue-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue disabled:opacity-50 transition-all active:scale-95"
               >
                   <span v-if="loading">Menambahkan...</span>
                   <span v-else>Tambah User</span>
               </button>
           </div>
        </form>
            </div>
        </div>
      </div>
    </div>
  </div>
</template>
