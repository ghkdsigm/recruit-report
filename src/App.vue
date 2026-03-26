<template>
  <div class="flex h-screen overflow-hidden bg-gray-100">
    <Sidebar :active-menu="activeMenu" @change="activeMenu = $event" />
    <div class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <main class="flex-1 overflow-y-auto p-5">
        <RecruitDashboard />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import TopBar from './components/TopBar.vue'
import RecruitDashboard from './views/RecruitDashboard.vue'

const activeMenu = ref('dashboard')
</script>
