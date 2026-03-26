<template>
  <div class="space-y-md">

    <!-- ── Row 1: 지원 현황 + 면접 현황 ── -->
    <div class="grid grid-cols-2 gap-md">

      <!-- 지원 현황 -->
      <div class="bg-white rounded-lg p-md" style="border:1px solid #f0f0f0">
        <div class="flex items-center justify-between mb-md">
          <div class="flex items-center gap-xs">
            <span class="w-7 h-7 rounded flex items-center justify-center" style="background:#e6f4ff">
              <svg class="w-4 h-4" style="color:#1677ff" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
            </span>
            <div>
              <h3 class="text-base font-semibold" style="color:rgba(0,0,0,0.88)">지원 현황</h3>
              <p class="text-sm" style="color:rgba(0,0,0,0.45)">최근 7일 기준</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-sm" style="color:rgba(0,0,0,0.45)">지원 월간 누적</p>
            <p class="text-sm" style="color:rgba(0,0,0,0.45)">당월 기준 (03.01 ~ 03.31)</p>
          </div>
        </div>

        <div class="flex items-center gap-lg">
          <CircularProgress :percent="72" label="서류접수율" :size="120" color="#1677ff" />
          <div class="flex-1 grid grid-cols-2 gap-x-lg gap-y-sm">
            <StatItem label="지원 접수" :value="320" unit="명" />
            <StatItem label="검토 완료" :value="230" unit="명" />
            <StatItem label="서류 합격" :value="95"  unit="명" color="#52c41a" />
            <StatItem label="서류 불합격" :value="135" unit="명" color="#ff4d4f" />
          </div>
        </div>

        <div class="mt-md flex items-center gap-md flex-wrap" style="border-top:1px solid #f0f0f0; padding-top:12px">
          <LegendDot color="#1677ff" label="지원 접수" />
          <LegendDot color="#4096ff" label="검토 완료" />
          <LegendDot color="#52c41a" label="서류 합격" />
          <LegendDot color="#ff4d4f" label="서류 불합격" />
        </div>
      </div>

      <!-- 면접 현황 -->
      <div class="bg-white rounded-lg p-md" style="border:1px solid #f0f0f0">
        <div class="flex items-center justify-between mb-md">
          <div class="flex items-center gap-xs">
            <span class="w-7 h-7 rounded flex items-center justify-center" style="background:#f6ffed">
              <svg class="w-4 h-4" style="color:#52c41a" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </span>
            <div>
              <h3 class="text-base font-semibold" style="color:rgba(0,0,0,0.88)">면접 현황</h3>
              <p class="text-sm" style="color:rgba(0,0,0,0.45)">당일 면접 기준</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-sm" style="color:rgba(0,0,0,0.45)">면접 월간 누적</p>
            <p class="text-sm" style="color:rgba(0,0,0,0.45)">당월 기준 (03.01 ~ 03.31)</p>
          </div>
        </div>

        <div class="flex items-center gap-lg">
          <CircularProgress :percent="58" label="면접진행률" :size="120" color="#52c41a" />
          <div class="flex-1 grid grid-cols-2 gap-x-lg gap-y-sm">
            <StatItem label="면접 예정" :value="42" unit="명" />
            <StatItem label="1차 완료"  :value="38" unit="명" />
            <StatItem label="최종 완료" :value="24" unit="명" color="#1677ff" />
            <StatItem label="긴급 면접" :value="3"  unit="명" color="#ff4d4f" />
          </div>
        </div>

        <div class="mt-md flex items-center gap-md flex-wrap" style="border-top:1px solid #f0f0f0; padding-top:12px">
          <LegendDot color="#52c41a" label="면접 예정" />
          <LegendDot color="#b7eb8f" label="1차 완료" />
          <LegendDot color="#1677ff" label="최종 완료" />
          <LegendDot color="#ff4d4f" label="긴급 면접" />
        </div>
      </div>
    </div>

    <!-- ── Row 2: 지원자 추이 + 마감 임박 공고 ── -->
    <div class="grid grid-cols-5 gap-md">

      <!-- 지원자 추이 -->
      <div class="col-span-3 bg-white rounded-lg p-md" style="border:1px solid #f0f0f0">
        <div class="flex items-center justify-between mb-md">
          <div class="flex items-center gap-sm">
            <div class="flex items-center gap-xs">
              <span class="w-7 h-7 rounded flex items-center justify-center" style="background:#e6f4ff">
                <svg class="w-4 h-4" style="color:#1677ff" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
                </svg>
              </span>
              <h3 class="text-base font-semibold" style="color:rgba(0,0,0,0.88)">지원자 추이</h3>
            </div>
            <p class="text-sm" style="color:rgba(0,0,0,0.45)">기준 조회 기간 : 최근 30일</p>
          </div>
          <div class="flex items-center gap-xxs">
            <TabBtn v-for="t in tabs" :key="t" :label="t" :active="activeTab === t" @click="activeTab = t"/>
          </div>
        </div>
        <LineChart />
      </div>

      <!-- 마감 임박 공고 -->
      <div class="col-span-2 bg-white rounded-lg p-md" style="border:1px solid #f0f0f0">
        <div class="flex items-center gap-xs mb-md">
          <span class="w-7 h-7 rounded flex items-center justify-center" style="background:#fffbe6">
            <svg class="w-4 h-4" style="color:#faad14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </span>
          <h3 class="text-base font-semibold" style="color:rgba(0,0,0,0.88)">마감 임박 공고</h3>
          <svg class="w-3.5 h-3.5 ml-0.5" style="color:rgba(0,0,0,0.25)" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
          </svg>
        </div>
        <div class="space-y-xs">
          <PostingItem v-for="item in postings" :key="item.id" :item="item" />
        </div>
      </div>
    </div>

    <!-- ── Row 3: 채용 단계 + 부서별 + 합격자 ── -->
    <div class="grid grid-cols-3 gap-md">

      <!-- 채용 단계 현황 -->
      <div class="bg-white rounded-lg p-md" style="border:1px solid #f0f0f0">
        <h3 class="text-base font-semibold mb-md flex items-center gap-xs" style="color:rgba(0,0,0,0.88)">
          <span class="w-1 h-4 rounded-full inline-block" style="background:#1677ff"/>
          채용 단계 현황
          <span class="text-sm font-normal ml-xxs" style="color:rgba(0,0,0,0.45)">서류합격 이후</span>
        </h3>
        <div class="space-y-sm">
          <StageRow v-for="s in stages" :key="s.label" :item="s" />
        </div>
      </div>

      <!-- 부서별 지원 현황 -->
      <div class="bg-white rounded-lg p-md" style="border:1px solid #f0f0f0">
        <h3 class="text-base font-semibold mb-md flex items-center gap-xs" style="color:rgba(0,0,0,0.88)">
          <span class="w-1 h-4 rounded-full inline-block" style="background:#52c41a"/>
          부서별 지원 현황
          <span class="text-sm font-normal ml-xxs" style="color:rgba(0,0,0,0.45)">최근 7일</span>
        </h3>
        <div class="space-y-xxs">
          <DeptRow v-for="d in depts" :key="d.name" :item="d" />
        </div>
      </div>

      <!-- 합격자 현황 -->
      <div class="bg-white rounded-lg p-md" style="border:1px solid #f0f0f0">
        <div class="flex items-center justify-between mb-sm">
          <h3 class="text-base font-semibold flex items-center gap-xs" style="color:rgba(0,0,0,0.88)">
            <span class="w-1 h-4 rounded-full inline-block" style="background:#722ed1"/>
            최종 합격자 현황
          </h3>
          <span class="text-sm" style="color:rgba(0,0,0,0.45)">현재 인원</span>
        </div>
        <div class="space-y-xxs">
          <OfferRow v-for="o in offers" :key="o.name" :item="o" />
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import CircularProgress from '../components/CircularProgress.vue'
import LineChart from '../components/LineChart.vue'

// ── 인라인 소형 컴포넌트 ──

const StatItem = {
  props: ['label', 'value', 'unit', 'color'],
  template: `
    <div>
      <p class="text-sm mb-xxs" style="color:rgba(0,0,0,0.45)">{{ label }}</p>
      <p class="text-xl font-semibold" :style="{ color: color || 'rgba(0,0,0,0.88)' }">
        {{ value.toLocaleString() }}<span class="text-sm font-normal ml-xxs" style="color:rgba(0,0,0,0.45)">{{ unit }}</span>
      </p>
    </div>
  `,
}

const LegendDot = {
  props: ['color', 'label'],
  template: `
    <div class="flex items-center gap-xxs">
      <span class="w-2 h-2 rounded-full inline-block flex-shrink-0" :style="{ background: color }"/>
      <span class="text-sm" style="color:rgba(0,0,0,0.45)">{{ label }}</span>
    </div>
  `,
}

const TabBtn = {
  props: ['label', 'active'],
  emits: ['click'],
  template: `
    <button @click="$emit('click')"
      class="text-sm px-xs py-xxs rounded transition-colors"
      :style="active
        ? 'background:#1677ff; color:white; font-weight:500'
        : 'color:rgba(0,0,0,0.45); background:transparent'"
      :class="active ? '' : 'hover:bg-neutral-fillTert'">
      {{ label }}
    </button>
  `,
}

const PostingItem = {
  props: ['item'],
  template: `
    <div class="flex items-center justify-between py-xs" style="border-bottom:1px solid #f0f0f0">
      <div class="flex items-center gap-xs min-w-0">
        <span class="text-sm px-xxs py-xxs rounded font-medium flex-shrink-0"
          :style="item.urgent
            ? 'background:#fff2f0; color:#ff4d4f'
            : 'background:#e6f4ff; color:#1677ff'">
          D-{{ item.dday }}
        </span>
        <p class="text-sm truncate" style="color:rgba(0,0,0,0.65)">{{ item.title }}</p>
      </div>
      <span class="text-sm flex-shrink-0 ml-xs" style="color:rgba(0,0,0,0.45)">{{ item.date }}</span>
    </div>
  `,
}

const StageRow = {
  props: ['item'],
  template: `
    <div class="flex items-center justify-between gap-xs">
      <span class="text-sm flex-shrink-0 w-16" style="color:rgba(0,0,0,0.65)">{{ item.label }}</span>
      <div class="flex-1 h-1.5 rounded-full overflow-hidden" style="background:#f0f0f0">
        <div class="h-full rounded-full transition-all" :style="{ width: item.pct + '%', background: item.color }"/>
      </div>
      <span class="text-sm font-medium flex-shrink-0 w-8 text-right" style="color:rgba(0,0,0,0.88)">{{ item.count }}명</span>
    </div>
  `,
}

const DeptRow = {
  props: ['item'],
  template: `
    <div class="flex items-center justify-between py-xs" style="border-bottom:1px solid #f0f0f0">
      <div class="flex items-center gap-xs">
        <span class="w-1.5 h-1.5 rounded-full flex-shrink-0" style="background:#52c41a"/>
        <span class="text-sm" style="color:rgba(0,0,0,0.65)">{{ item.name }}</span>
      </div>
      <div class="flex items-center gap-sm">
        <span class="text-sm" style="color:rgba(0,0,0,0.45)">{{ item.date }}</span>
        <span class="text-sm font-semibold w-8 text-right" style="color:rgba(0,0,0,0.88)">{{ item.count }}명</span>
      </div>
    </div>
  `,
}

const OfferRow = {
  props: ['item'],
  template: `
    <div class="flex items-center justify-between py-xs" style="border-bottom:1px solid #f0f0f0">
      <div class="flex items-center gap-xs min-w-0">
        <div class="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium"
          style="background:#f9f0ff; color:#722ed1">
          {{ item.name[0] }}
        </div>
        <div class="min-w-0">
          <p class="text-sm font-medium truncate" style="color:rgba(0,0,0,0.88)">{{ item.name }}</p>
          <p class="text-sm truncate" style="color:rgba(0,0,0,0.45)">{{ item.dept }}</p>
        </div>
      </div>
      <span class="text-sm px-xs py-xxs rounded-full font-medium flex-shrink-0"
        :style="item.status === '입사확정'
          ? 'background:#f6ffed; color:#52c41a'
          : item.status === '처우협의'
          ? 'background:#fffbe6; color:#faad14'
          : 'background:rgba(0,0,0,0.04); color:rgba(0,0,0,0.45)'">
        {{ item.status }}
      </span>
    </div>
  `,
}

// ── 데이터 ──
const activeTab = ref('전체')
const tabs = ['전체', '신입', '경력']

const postings = [
  { id: 1, title: '백엔드 개발자 (Python/Django)', date: '03.31', dday: 5,  urgent: true  },
  { id: 2, title: '프론트엔드 개발자 (Vue.js)',    date: '04.05', dday: 10, urgent: false },
  { id: 3, title: 'iOS 개발자 (Swift)',            date: '04.10', dday: 15, urgent: false },
  { id: 4, title: '데이터 엔지니어',               date: '04.02', dday: 7,  urgent: true  },
  { id: 5, title: 'DevOps / SRE',                  date: '04.15', dday: 20, urgent: false },
]

const stages = [
  { label: '서류 검토',  count: 95, pct: 100, color: '#1677ff' },
  { label: '1차 면접',   count: 62, pct: 65,  color: '#4096ff' },
  { label: '2차 면접',   count: 38, pct: 40,  color: '#52c41a' },
  { label: '최종 면접',  count: 24, pct: 25,  color: '#389e0d' },
  { label: '처우 협의',  count: 14, pct: 15,  color: '#faad14' },
  { label: '최종 합격',  count: 10, pct: 11,  color: '#722ed1' },
]

const depts = [
  { name: '백엔드 개발',  date: '03.25', count: 87 },
  { name: '프론트엔드',   date: '03.23', count: 64 },
  { name: '데이터 분석',  date: '03.22', count: 52 },
  { name: '기획/PM',      date: '03.20', count: 48 },
  { name: 'DevOps',       date: '03.19', count: 31 },
  { name: '디자인',       date: '03.18', count: 38 },
]

const offers = [
  { name: '김지현', dept: '백엔드 개발',  status: '입사확정' },
  { name: '이승우', dept: '프론트엔드',   status: '처우협의' },
  { name: '박소연', dept: '데이터 분석',  status: '입사확정' },
  { name: '최민준', dept: 'DevOps',       status: '검토중'   },
  { name: '정하늘', dept: '기획/PM',      status: '입사확정' },
  { name: '한서윤', dept: '디자인',       status: '처우협의' },
]
</script>
