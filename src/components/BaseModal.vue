<script setup lang="ts">
// Props and Emits are macro-compilers in <script setup>, no import needed.

defineProps<{
  isOpen: boolean
  title?: string
  width?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black bg-opacity-50 transition-opacity">
    <div 
      class="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full mx-4 transform transition-all"
      :class="width || 'max-w-md'"
    >
      <!-- Header -->
      <div v-if="title" class="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h3 class="text-lg font-medium text-gray-900 dark:text-gray-100">{{ title }}</h3>
        <button @click="emit('close')" class="text-gray-400 hover:text-gray-500 focus:outline-none">
          <span class="sr-only">Close</span>
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Body -->
      <div class="px-6 py-4">
        <slot></slot>
      </div>
      
      <!-- Footer (Optional slot) -->
      <div v-if="$slots.footer" class="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
        <slot name="footer"></slot>
      </div>
    </div>
  </div>
</template>
