<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { authApi } from '@/api/auth'
import CryptoJS from 'crypto-js'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'success'): void
  (e: 'switchToRegister'): void
}>()

const authStore = useAuthStore()
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const errors = ref<Record<string, string>>({})

function validate(): boolean {
  errors.value = {}
  let isValid = true

  // Email - Required + Format
  if (!email.value.trim()) {
    errors.value.email = 'Email is required'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.value.email = 'Must be a valid email format'
    isValid = false
  }

  // Password - Required + Min 8 chars
  if (!password.value) {
    errors.value.password = 'Password is required'
    isValid = false
  } else if (password.value.length < 8) {
    errors.value.password = 'Password must be at least 8 characters'
    isValid = false
  }

  return isValid
}

async function handleLogin() {
  if (!validate()) return

  loading.value = true
  error.value = ''

  try {
    // Encrypt password with SHA-256 as per requirement (64 char hex string)
    const encryptedPassword = CryptoJS.SHA256(password.value).toString()

    // Debug: Log the exact payload being sent
    console.log('Login payload:', {
      email: email.value,
      password: encryptedPassword,
      passwordLength: encryptedPassword.length
    })

    const response = await authApi.login({
      email: email.value,
      password: encryptedPassword
    })
    
    // API Response: { status, iserror, message, data: { name, email, token } }
    if (response.data && response.data.data && response.data.data.token) {
      authStore.setToken(response.data.data.token)
      emit('success')
    } else {
      error.value = 'Token not found in response'
    }

  } catch (err: any) {
    if (err.response?.data?.message) {
      error.value = err.response.data.message
    } else if (err.response?.data?.err_message_en) {
      error.value = err.response.data.err_message_en
    } else {
      error.value = 'Login failed. Please check your credentials.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex bg-white font-sans">
    <!-- Left Side - Orange Background with Graphic -->
    <div class="hidden lg:flex w-1/2 bg-brand-orange relative items-center justify-center overflow-hidden">
      <!-- Decorative Circles/Network Graphic (CSS approximation) -->
      <div class="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full border-[20px] border-white"></div>
        <div class="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full border-[30px] border-white"></div>
        <!-- Add more nodes/lines if needed using SVG for better accuracy later -->
        <svg class="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
           <circle cx="20" cy="20" r="5" fill="white" />
           <circle cx="80" cy="80" r="8" fill="white" />
           <line x1="20" y1="20" x2="80" y2="80" stroke="white" stroke-width="0.5" />
        </svg>
      </div>
      <div class="relative z-10 text-white text-center">
        <!-- Logo Placeholder -->
         <h1 class="text-4xl font-bold tracking-widest uppercase">BULLION</h1>
         <p class="text-sm tracking-widest opacity-80">ECOSYSTEM</p>
      </div>
    </div>

    <!-- Right Side - Login Form -->
    <div class="w-full lg:w-1/2 flex flex-col justify-center p-6 sm:p-12 bg-white relative h-full overflow-y-auto">
      <!-- Mobile Logo -->
      <div class="lg:hidden text-center mb-8">
         <h1 class="text-3xl font-bold tracking-widest uppercase text-brand-orange">BULLION</h1>
         <p class="text-xs tracking-widest text-gray-500">ECOSYSTEM</p>
      </div>

      <div class="w-full max-w-md mx-auto space-y-8">
        <div class="text-center lg:text-left">
          <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Login Admin</h2>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <div class="space-y-4">
            <div>
              <label for="email" class="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input 
                id="email" 
                v-model="email" 
                type="email" 
                class="block w-full rounded-lg border border-gray-300 px-4 py-3 placeholder-gray-400 shadow-sm focus:border-brand-orange focus:ring-brand-orange sm:text-sm transition-colors"
                placeholder="Masukkan email"
              >
              <span v-if="errors.email" class="text-xs text-red-500 mt-1 block">{{ errors.email }}</span>
            </div>
            <div>
              <label for="password" class="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <div class="relative">
                <input 
                  id="password" 
                  v-model="password" 
                  type="password" 
                  class="block w-full rounded-lg border border-gray-300 px-4 py-3 placeholder-gray-400 shadow-sm focus:border-brand-orange focus:ring-brand-orange sm:text-sm transition-colors"
                  placeholder="Masukkan password"
                >
              </div>
              <span v-if="errors.password" class="text-xs text-red-500 mt-1 block">{{ errors.password }}</span>
            </div>
          </div>

          <div v-if="error" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100 flex items-center">
            <svg class="w-4 h-4 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            {{ error }}
          </div>

        <button 
          type="submit" 
          :disabled="loading"
          class="flex w-full justify-center rounded-lg bg-brand-orange px-4 py-3 text-sm font-bold text-white shadow-lg shadow-orange-200 hover:bg-brand-orange-hover focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform active:scale-95"
        >
          <span v-if="loading">Loading...</span>
          <span v-else>Masuk</span>
        </button>
    </form>
  </div>
  </div>
</div>
</template>
