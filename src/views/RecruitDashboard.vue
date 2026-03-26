<template>
  <div class="space-y-4">

    <!-- ── Row 1: 지원 현황 + 면접 현황 ── -->
    <div class="grid grid-cols-2 gap-4">

      <!-- 지원 현황 -->
      <div class="bg-white rounded-xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 bg-brand-50 rounded-lg flex items-center justify-center">
              <svg class="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
            </span>
            <div>
              <h3 class="text-sm font-semibold text-gray-800">지원 현황</h3>
              <p class="text-xs text-gray-400">최근 7일 기준</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-xs text-gray-400">지원 월간 누적</p>
            <p class="text-xs text-gray-400">당월 기준 (03.01 ~ 03.31)</p>
          </div>
        </div>

        <div class="flex items-center gap-6">
          <!-- 원형 차트 -->
          <CircularProgress :percent="72" label="서류접수율" :size="120" color="#22c55e" />

          <!-- 상세 수치 -->
          <div class="flex-1 grid grid-cols-2 gap-x-6 gap-y-3">
            <StatItem label="지원 접수" :value="320" unit="명" />
            <StatItem label="검토 완료" :value="230" unit="명" />
            <StatItem label="서류 합격" :value="95"  unit="명" />
            <StatItem label="서류 불합격" :value="135" unit="명" highlight />
          </div>
        </div>

        <!-- 범례 -->
        <div class="mt-4 flex items-center gap-4 flex-wrap">
          <LegendDot color="bg-brand-400"  label="지원 접수" />
          <LegendDot color="bg-brand-300"  label="검토 완료" />
          <LegendDot color="bg-teal-400"   label="서류 합격" />
          <LegendDot color="bg-gray-300"   label="서류 불합격" />
        </div>
      </div>

      <!-- 면접 현황 -->
      <div class="bg-white rounded-xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 bg-teal-50 rounded-lg flex items-center justify-center">
              <svg class="w-4 h-4 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </span>
            <div>
              <h3 class="text-sm font-semibold text-gray-800">면접 현황</h3>
              <p class="text-xs text-gray-400">당일 면접 기준</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-xs text-gray-400">면접 월간 누적</p>
            <p class="text-xs text-gray-400">당월 기준 (03.01 ~ 03.31)</p>
          </div>
        </div>

        <div class="flex items-center gap-6">
          <CircularProgress :percent="58" label="면접진행률" :size="120" color="#14b8a6" />
          <div class="flex-1 grid grid-cols-2 gap-x-6 gap-y-3">
            <StatItem label="면접 예정" :value="42"  unit="명" />
            <StatItem label="1차 완료"  :value="38"  unit="명" />
            <StatItem label="최종 완료" :value="24"  unit="명" />
            <StatItem label="긴급 면접" :value="3"   unit="명" highlight />
          </div>
        </div>

        <div class="mt-4 flex items-center gap-4 flex-wrap">
          <LegendDot color="bg-teal-400"  label="면접 예정" />
          <LegendDot color="bg-teal-300"  label="1차 완료" />
          <LegendDot color="bg-brand-400" label="최종 완료" />
          <LegendDot color="bg-red-300"   label="긴급 면접" />
        </div>
      </div>
    </div>

    <!-- ── Row 2: 지원자 추이 차트 + 품절 현황 스타일 직무별 현황 ── -->
    <div class="grid grid-cols-5 gap-4">

      <!-- 지원자 추이 -->
      <div class="col-span-3 bg-white rounded-xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 bg-brand-50 rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
                </svg>
              </span>
              <h3 class="text-sm font-semibold text-gray-800">지원자 추이</h3>
            </div>
            <p class="text-xs text-gray-400">기준 조회 기간 : 최근 30일</p>
          </div>
          <div class="flex items-center gap-1.5">
            <TabBtn v-for="t in tabs" :key="t" :label="t" :active="activeTab === t" @click="activeTab = t"/>
          </div>
        </div>
        <LineChart />
      </div>

      <!-- 채용 공고 현황 -->
      <div class="col-span-2 bg-white rounded-xl p-5 shadow-sm">
        <div class="flex items-center gap-2 mb-4">
          <span class="w-7 h-7 bg-amber-50 rounded-lg flex items-center justify-center">
            <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </span>
          <h3 class="text-sm font-semibold text-gray-800">마감 임박 공고</h3>
          <svg class="w-3.5 h-3.5 text-gray-400 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
          </svg>
        </div>
        <div class="space-y-2.5">
          <PostingItem
            v-for="item in postings"
            :key="item.id"
            :item="item"
          />
        </div>
      </div>
    </div>

    <!-- ── Row 3: 채용 단계 현황 + 반품 스타일 + 재고 스타일 ── -->
    <div class="grid grid-cols-3 gap-4">

      <!-- 채용 단계 현황 -->
      <div class="bg-white rounded-xl p-5 shadow-sm">
        <h3 class="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span class="w-1.5 h-4 bg-brand-500 rounded-full inline-block"/>
          채용 단계 현황
          <span class="text-xs text-gray-400 font-normal ml-1">서류합격 이후 기준</span>
        </h3>
        <div class="space-y-2.5">
          <StageRow v-for="s in stages" :key="s.label" :item="s" />
        </div>
      </div>

      <!-- 부서별 지원 현황 -->
      <div class="bg-white rounded-xl p-5 shadow-sm">
        <h3 class="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span class="w-1.5 h-4 bg-teal-500 rounded-full inline-block"/>
          부서별 지원 현황
          <span class="text-xs text-gray-400 font-normal ml-1">최근 7일 기준</span>
        </h3>
        <div class="space-y-2">
          <DeptRow
            v-for="d in depts"
            :key="d.name"
            :item="d"
          />
        </div>
      </div>

      <!-- 합격자 현황 -->
      <div class="bg-white rounded-xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-semibold text-gray-800 flex items-center gap-2">
            <span class="w-1.5 h-4 bg-violet-500 rounded-full inline-block"/>
            최종 합격자 현황
          </h3>
          <span class="text-xs text-gray-400">현재 인원</span>
        </div>
        <div class="space-y-2">
          <OfferRow
            v-for="o in offers"
            :key="o.name"
            :item="o"
          />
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

// StatItem
const StatItem = {
  props: ['label', 'value', 'unit', 'highlight'],
  template: `
    <div>
      <p class="text-xs text-gray-400 mb-0.5">{{ label }}</p>
      <p :class="['text-lg font-bold', highlight ? 'text-red-500' : 'text-gray-800']">
        {{ value.toLocaleString() }}<span class="text-xs font-normal text-gray-400 ml-0.5">{{ unit }}</span>
      </p>
    </div>
  `,
}

const LegendDot = {
  props: ['color', 'label'],
  template: `
    <div class="flex items-center gap-1.5">
      <span :class="['w-2 h-2 rounded-full inline-block', color]"/>
      <span class="text-xs text-gray-400">{{ label }}</span>
    </div>
  `,
}

const TabBtn = {
  props: ['label', 'active'],
  emits: ['click'],
  template: `
    <button @click="$emit('click')"
      :class="['text-xs px-2.5 py-1 rounded-md font-medium transition-colors',
        active ? 'bg-brand-500 text-white' : 'text-gray-500 hover:bg-gray-100']">
      {{ label }}
    </button>
  `,
}

const PostingItem = {
  props: ['item'],
  template: `
    <div class="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
      <div class="flex items-center gap-2 min-w-0">
        <span :class="['text-xs px-1.5 py-0.5 rounded font-medium flex-shrink-0',
          item.urgent ? 'bg-red-50 text-red-500' : 'bg-brand-50 text-brand-600']">
          {{ item.urgent ? 'D-' + item.dday : 'D-' + item.dday }}
        </span>
        <p class="text-xs text-gray-700 truncate">{{ item.title }}</p>
      </div>
      <span class="text-xs text-gray-400 flex-shrink-0 ml-2">{{ item.date }}</span>
    </div>
  `,
}

const StageRow = {
  props: ['item'],
  template: `
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2 flex-1">
        <span class="text-xs text-gray-600 w-16 flex-shrink-0">{{ item.label }}</span>
        <div class="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div :class="['h-full rounded-full transition-all', item.color]"
            :style="{ width: item.pct + '%' }"/>
        </div>
      </div>
      <span class="text-xs font-semibold text-gray-700 w-10 text-right">{{ item.count }}명</span>
    </div>
  `,
}

const DeptRow = {
  props: ['item'],
  template: `
    <div class="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
      <div class="flex items-center gap-2">
        <span class="w-1.5 h-1.5 rounded-full bg-teal-400 inline-block flex-shrink-0"/>
        <span class="text-xs text-gray-700">{{ item.name }}</span>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-xs text-gray-400">{{ item.date }}</span>
        <span class="text-xs font-semibold text-gray-800 w-8 text-right">{{ item.count }}명</span>
      </div>
    </div>
  `,
}

const OfferRow = {
  props: ['item'],
  template: `
    <div class="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
      <div class="flex items-center gap-2 min-w-0">
        <div class="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center flex-shrink-0">
          <span class="text-xs text-violet-600 font-medium">{{ item.name[0] }}</span>
        </div>
        <div class="min-w-0">
          <p class="text-xs font-medium text-gray-800 truncate">{{ item.name }}</p>
          <p class="text-xs text-gray-400 truncate">{{ item.dept }}</p>
        </div>
      </div>
      <span :class="['text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0',
        item.status === '입사확정' ? 'bg-brand-50 text-brand-600' :
        item.status === '처우협의' ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-500']">
        {{ item.status }}
      </span>
    </div>
  `,
}

// ── 데이터 ──

const activeTab = ref('전체')
const tabs = ['전체', '신입', '경력']

const postings = [
  { id: 1, title: '백엔드 개발자 (Python/Django)', date: '03.31', dday: 5,  urgent: true },
  { id: 2, title: '프론트엔드 개발자 (Vue.js)',    date: '04.05', dday: 10, urgent: false },
  { id: 3, title: 'iOS 개발자 (Swift)',            date: '04.10', dday: 15, urgent: false },
  { id: 4, title: '데이터 엔지니어',               date: '04.02', dday: 7,  urgent: true },
  { id: 5, title: 'DevOps / SRE',                  date: '04.15', dday: 20, urgent: false },
]

const stages = [
  { label: '서류 검토',  count: 95,  pct: 100, color: 'bg-brand-400' },
  { label: '1차 면접',   count: 62,  pct: 65,  color: 'bg-teal-400' },
  { label: '2차 면접',   count: 38,  pct: 40,  color: 'bg-teal-300' },
  { label: '최종 면접',  count: 24,  pct: 25,  color: 'bg-violet-400' },
  { label: '처우 협의',  count: 14,  pct: 15,  color: 'bg-amber-400' },
  { label: '최종 합격',  count: 10,  pct: 11,  color: 'bg-brand-500' },
]

const depts = [
  { name: '백엔드 개발',   date: '03.25', count: 87 },
  { name: '프론트엔드',    date: '03.23', count: 64 },
  { name: '데이터 분석',   date: '03.22', count: 52 },
  { name: '기획/PM',       date: '03.20', count: 48 },
  { name: 'DevOps',        date: '03.19', count: 31 },
  { name: '디자인',        date: '03.18', count: 38 },
]

const offers = [
  { name: '김지현', dept: '백엔드 개발',  status: '입사확정' },
  { name: '이승우', dept: '프론트엔드',   status: '처우협의' },
  { name: '박소연', dept: '데이터 분석',  status: '입사확정' },
  { name: '최민준', dept: 'DevOps',       status: '검토중' },
  { name: '정하늘', dept: '기획/PM',      status: '입사확정' },
  { name: '한서윤', dept: '디자인',       status: '처우협의' },
]
</script>
