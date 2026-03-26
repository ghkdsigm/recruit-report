<template>
  <div class="w-full">
    <svg :viewBox="`0 0 ${W} ${H}`" class="w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stop-color="#22c55e" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#22c55e" stop-opacity="0.02"/>
        </linearGradient>
        <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stop-color="#14b8a6" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#14b8a6" stop-opacity="0.02"/>
        </linearGradient>
      </defs>

      <!-- 가로 그리드 -->
      <g v-for="i in 5" :key="'g'+i">
        <line
          :x1="padL" :y1="padT + (i-1) * innerH / 4"
          :x2="W - padR" :y2="padT + (i-1) * innerH / 4"
          stroke="#f0f0f0" stroke-width="1"
        />
        <text
          :x="padL - 6"
          :y="padT + (i-1) * innerH / 4 + 4"
          text-anchor="end" font-size="10" fill="#9ca3af"
        >{{ yLabels[4 - (i-1)] }}</text>
      </g>

      <!-- 면적 (series 1) -->
      <path :d="areaPath(series1)" fill="url(#areaGrad)" />
      <!-- 면적 (series 2) -->
      <path :d="areaPath(series2)" fill="url(#areaGrad2)" />

      <!-- 선 (series 2) -->
      <polyline :points="linePts(series2)" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linejoin="round"/>
      <!-- 선 (series 1) -->
      <polyline :points="linePts(series1)" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linejoin="round"/>

      <!-- 점 (series 1) -->
      <g v-for="(p, i) in pts(series1)" :key="'d1'+i">
        <circle :cx="p.x" :cy="p.y" r="3.5" fill="white" stroke="#22c55e" stroke-width="2"/>
      </g>

      <!-- X축 레이블 -->
      <g v-for="(label, i) in xLabels" :key="'xl'+i">
        <text
          :x="xPos(i)"
          :y="H - 2"
          text-anchor="middle" font-size="10" fill="#9ca3af"
        >{{ label }}</text>
      </g>
    </svg>

    <!-- 범례 -->
    <div class="flex items-center gap-5 mt-2 px-1">
      <div class="flex items-center gap-1.5">
        <span class="w-3 h-0.5 bg-brand-500 rounded inline-block"/>
        <span class="text-xs text-gray-500">지원자</span>
      </div>
      <div class="flex items-center gap-1.5">
        <span class="w-3 h-0.5 bg-teal-500 rounded inline-block"/>
        <span class="text-xs text-gray-500">서류합격</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const W = 400, H = 160
const padL = 32, padR = 12, padT = 12, padB = 20
const innerW = W - padL - padR
const innerH = H - padT - padB

const xLabels = ['03/01','03/05','03/10','03/15','03/20','03/25','03/30']
const series1 = [28, 72, 55, 88, 65, 78, 45]   // 지원자
const series2 = [10, 30, 22, 40, 28, 35, 18]   // 서류합격

const allVals = [...series1, ...series2]
const maxV = Math.max(...allVals) * 1.1
const minV = 0

const yLabels = computed(() => {
  return [0, 25, 50, 75, 100].map(p => Math.round(minV + (maxV - minV) * p / 100))
})

function xPos(i) { return padL + (i / (xLabels.length - 1)) * innerW }
function yPos(v) { return padT + innerH - ((v - minV) / (maxV - minV)) * innerH }

function pts(series) {
  return series.map((v, i) => ({ x: xPos(i), y: yPos(v) }))
}

function linePts(series) {
  return pts(series).map(p => `${p.x},${p.y}`).join(' ')
}

function areaPath(series) {
  const p = pts(series)
  const bottom = padT + innerH
  const points = p.map(pt => `${pt.x},${pt.y}`).join(' L ')
  return `M ${p[0].x},${bottom} L ${points} L ${p[p.length-1].x},${bottom} Z`
}
</script>
