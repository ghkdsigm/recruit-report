<template>
  <div class="w-full">
    <svg :viewBox="`0 0 ${W} ${H}`" class="w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stop-color="#1677ff" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#1677ff" stop-opacity="0.01"/>
        </linearGradient>
        <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stop-color="#52c41a" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#52c41a" stop-opacity="0.01"/>
        </linearGradient>
      </defs>

      <!-- 가로 그리드 -->
      <g v-for="i in 5" :key="'g'+i">
        <line
          :x1="padL" :y1="padT + (i-1) * innerH / 4"
          :x2="W - padR" :y2="padT + (i-1) * innerH / 4"
          stroke="#f0f0f0" stroke-width="1"
        />
        <text :x="padL - 6" :y="padT + (i-1) * innerH / 4 + 4"
          text-anchor="end" font-size="10" fill="rgba(0,0,0,0.45)">
          {{ yLabels[4 - (i-1)] }}
        </text>
      </g>

      <!-- 면적 -->
      <path :d="areaPath(series2)" fill="url(#gradGreen)" />
      <path :d="areaPath(series1)" fill="url(#gradBlue)" />

      <!-- 선 -->
      <polyline :points="linePts(series2)" fill="none" stroke="#52c41a" stroke-width="1.5" stroke-linejoin="round" stroke-dasharray="4 2"/>
      <polyline :points="linePts(series1)" fill="none" stroke="#1677ff" stroke-width="2" stroke-linejoin="round"/>

      <!-- 점 (series 1) -->
      <g v-for="(p, i) in pts(series1)" :key="'d'+i">
        <circle :cx="p.x" :cy="p.y" r="3" fill="white" stroke="#1677ff" stroke-width="1.5"/>
      </g>

      <!-- X축 레이블 -->
      <text v-for="(label, i) in xLabels" :key="'xl'+i"
        :x="xPos(i)" :y="H - 2"
        text-anchor="middle" font-size="10" fill="rgba(0,0,0,0.45)">
        {{ label }}
      </text>
    </svg>

    <!-- 범례 -->
    <div class="flex items-center gap-md mt-xs px-xxs">
      <div class="flex items-center gap-xxs">
        <span class="w-4 h-0.5 inline-block rounded" style="background:#1677ff"/>
        <span class="text-sm" style="color:rgba(0,0,0,0.45)">지원자</span>
      </div>
      <div class="flex items-center gap-xxs">
        <span class="w-4 inline-block" style="border-top: 1.5px dashed #52c41a"/>
        <span class="text-sm" style="color:rgba(0,0,0,0.45)">서류합격</span>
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
const series1 = [28, 72, 55, 88, 65, 78, 45]
const series2 = [10, 30, 22, 40, 28, 35, 18]

const maxV = Math.max(...series1, ...series2) * 1.1

const yLabels = computed(() =>
  [0, 25, 50, 75, 100].map(p => Math.round(maxV * p / 100))
)

function xPos(i) { return padL + (i / (xLabels.length - 1)) * innerW }
function yPos(v) { return padT + innerH - (v / maxV) * innerH }
function pts(s)  { return s.map((v, i) => ({ x: xPos(i), y: yPos(v) })) }
function linePts(s) { return pts(s).map(p => `${p.x},${p.y}`).join(' ') }
function areaPath(s) {
  const p = pts(s)
  const bottom = padT + innerH
  return `M ${p[0].x},${bottom} L ${p.map(pt => `${pt.x},${pt.y}`).join(' L ')} L ${p[p.length-1].x},${bottom} Z`
}
</script>
