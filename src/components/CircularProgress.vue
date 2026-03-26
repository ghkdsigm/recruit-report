<template>
  <div class="relative flex items-center justify-center" :style="{ width: size + 'px', height: size + 'px' }">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="-rotate-90">
      <!-- 배경 트랙 -->
      <circle
        :cx="size / 2" :cy="size / 2" :r="radius"
        fill="none" :stroke="trackColor" :stroke-width="strokeWidth"
      />
      <!-- 진행 -->
      <circle
        :cx="size / 2" :cy="size / 2" :r="radius"
        fill="none" :stroke="color" :stroke-width="strokeWidth"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="offset"
        style="transition: stroke-dashoffset 1s ease"
      />
    </svg>
    <!-- 중앙 텍스트 -->
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <span class="font-semibold leading-none" :style="{ fontSize: size * 0.19 + 'px', color: 'rgba(0,0,0,0.88)' }">
        {{ percent }}%
      </span>
      <span class="mt-0.5" :style="{ fontSize: size * 0.1 + 'px', color: 'rgba(0,0,0,0.45)' }">{{ label }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  percent:     { type: Number, default: 0 },
  label:       { type: String, default: '' },
  size:        { type: Number, default: 120 },
  strokeWidth: { type: Number, default: 9 },
  color:       { type: String, default: '#1677ff' },
  trackColor:  { type: String, default: '#f0f0f0' },
})

const radius       = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const offset       = computed(() => circumference.value * (1 - props.percent / 100))
</script>
