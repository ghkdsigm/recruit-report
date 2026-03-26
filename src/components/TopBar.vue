<template>
  <header class="bg-white border-b border-gray-100 px-5 py-2.5 flex items-center gap-4 flex-shrink-0">
    <!-- 공지사항 -->
    <div class="flex-1 flex items-center gap-3 min-w-0">
      <div class="flex items-center gap-2 flex-shrink-0">
        <span class="text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">공지사항</span>
      </div>
      <div class="overflow-hidden min-w-0">
        <p class="text-xs text-gray-600 truncate">2025년 하반기 신입사원 공개채용 일정이 확정되었습니다.</p>
      </div>
      <span class="text-xs text-gray-400 flex-shrink-0">2025.03.20</span>
    </div>

    <div class="w-px h-4 bg-gray-200 flex-shrink-0"/>

    <!-- 고객게시판 -->
    <div class="flex items-center gap-3 min-w-0">
      <div class="flex items-center gap-2 flex-shrink-0">
        <span class="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded">채용문의</span>
      </div>
      <p class="text-xs text-gray-600 truncate">서류 전형 결과는 이메일로 개별 안내됩니다.</p>
      <span class="text-xs text-gray-400 flex-shrink-0">2025.03.18</span>
    </div>

    <!-- 우측 아이콘 -->
    <div class="flex items-center gap-2 flex-shrink-0 ml-2">
      <button class="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors relative">
        <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
        </svg>
        <span class="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"/>
      </button>
      <div class="w-7 h-7 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs font-bold">
        HR
      </div>
    </div>
  </header>
</template>
