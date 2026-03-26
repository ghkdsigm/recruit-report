<template>
  <aside class="w-44 bg-white flex flex-col flex-shrink-0 h-full border-r border-neutral-borderSub">
    <!-- 로고 -->
    <div class="px-md py-xs border-b border-neutral-borderSub">
      <div class="flex items-center gap-xs">
        <div class="w-7 h-7 bg-blue-6 rounded flex items-center justify-center">
          <svg viewBox="0 0 20 20" fill="none" class="w-4 h-4">
            <path d="M10 2L3 7v11h5v-5h4v5h5V7L10 2z" fill="white"/>
          </svg>
        </div>
        <span class="text-base font-semibold" style="color:rgba(0,0,0,0.88)">RECRUIT</span>
      </div>
    </div>

    <!-- 회사 선택 -->
    <div class="px-sm py-xs border-b border-neutral-borderSub">
      <button class="w-full flex items-center gap-xs text-sm transition-colors"
        style="color:rgba(0,0,0,0.65)">
        <span class="w-6 h-6 bg-gold-1 rounded-full flex items-center justify-center text-xs" style="color:#d48806">🏢</span>
        <span class="font-medium truncate">개발팀 채용</span>
        <svg class="w-3 h-3 ml-auto" style="color:rgba(0,0,0,0.25)" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
    </div>

    <!-- 메뉴 -->
    <nav class="flex-1 px-xs py-xs space-y-xxs overflow-y-auto">
      <MenuItem
        v-for="item in menus"
        :key="item.id"
        :item="item"
        :active="activeMenu === item.id"
        @click="$emit('change', item.id)"
      />
    </nav>

    <!-- 하단 -->
    <div class="px-md py-xs border-t border-neutral-borderSub">
      <button class="flex items-center gap-xs text-sm transition-colors"
        style="color:rgba(0,0,0,0.45)">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
        </svg>
        사용법 보러가기
      </button>
    </div>
  </aside>
</template>

<script setup>
import MenuItem from './MenuItem.vue'

defineProps({ activeMenu: String })
defineEmits(['change'])

const menus = [
  {
    id: 'dashboard',
    label: '대시보드',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>`,
  },
  {
    id: 'posting',
    label: '공고 관리',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>`,
  },
  {
    id: 'applicant',
    label: '지원자 관리',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>`,
  },
  {
    id: 'interview',
    label: '면접 관리',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>`,
  },
  {
    id: 'offer',
    label: '합격자 관리',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>`,
  },
  {
    id: 'stats',
    label: '통계 분석',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>`,
  },
]
</script>
