<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  isOpen: boolean
}>()

const menuItems = [
  { name: 'User Aktif', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', active: true },
  { name: 'Menu 2', icon: 'M4 6h16M4 12h16M4 18h16', active: false },
  { name: 'Menu 3', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10', active: false },
  { name: 'Menu 4', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', active: false },
  { name: 'Menu 5', icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4', active: false },
]
</script>

<template>
  <aside 
    class="fixed inset-y-0 left-0 z-40 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0"
    :class="[isOpen ? 'translate-x-0' : '-translate-x-full']"
  >
    <!-- Logo -->
    <div class="flex items-center justify-center h-20 border-b border-gray-100">
      <div class="text-center">
        <h1 class="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-brand-blue to-brand-blue-hover uppercase tracking-widest">BULLION</h1>
         <p class="text-[10px] tracking-[0.2em] text-gray-500">ECOSYSTEM</p>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="mt-8 px-4 space-y-2">
      <a 
        v-for="item in menuItems" 
        :key="item.name"
        href="#"
        class="menu-item flex items-center px-4 py-3 rounded-lg text-sm font-medium"
        :class="[
          item.active 
            ? 'bg-brand-orange text-white shadow-md shadow-orange-200' 
            : 'text-gray-600 hover:bg-gray-50 hover:text-brand-orange'
        ]"
      >
        <svg class="w-5 h-5 mr-3 transition-transform" :class="{ 'scale-110': item.active }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon" />
        </svg>
        {{ item.name }}
      </a>
    </nav>
  </aside>
</template>
