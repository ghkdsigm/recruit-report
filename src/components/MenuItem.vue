<template>
  <button
    @click="$emit('click')"
    :class="[
      'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all',
      active
        ? 'bg-brand-50 text-brand-600'
        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
    ]"
  >
    <svg
      :class="['w-4 h-4 flex-shrink-0', active ? 'text-brand-500' : 'text-gray-400']"
      fill="none" stroke="currentColor" viewBox="0 0 24 24"
      v-html="item.icon"
    />
    <span>{{ item.label }}</span>
  </button>
</template>

<script setup>
defineProps({ item: Object, active: Boolean })
defineEmits(['click'])
</script>
