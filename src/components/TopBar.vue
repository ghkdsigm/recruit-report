<template>
  <header class="bg-white border-b px-md py-xs flex items-center gap-md flex-shrink-0"
    style="border-color:#f0f0f0">
    <!-- 공지사항 -->
    <div class="flex-1 flex items-center gap-sm min-w-0">
      <span class="text-sm font-medium px-xs py-xxs rounded flex-shrink-0"
        style="background:#e6f4ff; color:#1677ff">공지사항</span>
      <p class="text-sm truncate" style="color:rgba(0,0,0,0.65)">
        2025년 하반기 신입사원 공개채용 일정이 확정되었습니다.
      </p>
      <span class="text-sm flex-shrink-0" style="color:rgba(0,0,0,0.45)">2025.03.20</span>
    </div>

    <div class="w-px h-4 flex-shrink-0" style="background:#f0f0f0"/>

    <!-- 채용문의 -->
    <div class="flex items-center gap-sm min-w-0">
      <span class="text-sm font-medium px-xs py-xxs rounded flex-shrink-0"
        style="background:#f6ffed; color:#52c41a">채용문의</span>
      <p class="text-sm truncate" style="color:rgba(0,0,0,0.65)">
        서류 전형 결과는 이메일로 개별 안내됩니다.
      </p>
      <span class="text-sm flex-shrink-0" style="color:rgba(0,0,0,0.45)">2025.03.18</span>
    </div>

    <!-- 우측 아이콘 -->
    <div class="flex items-center gap-xs flex-shrink-0 ml-sm">
      <button class="w-8 h-8 rounded flex items-center justify-center transition-colors relative"
        style="color:rgba(0,0,0,0.45)"
        onmouseenter="this.style.background='rgba(0,0,0,0.04)'"
        onmouseleave="this.style.background='transparent'">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
        </svg>
        <span class="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style="background:#ff4d4f"/>
      </button>
      <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
        style="background:#1677ff">
        HR
      </div>
    </div>
  </header>
</template>
