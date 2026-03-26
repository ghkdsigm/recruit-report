<template>
  <button
    @click="$emit('click')"
    :class="[
      'w-full flex items-center gap-xs px-sm py-xxs rounded text-sm font-medium transition-all',
      active
        ? 'bg-blue-1 text-blue-6'
        : 'text-neutral-textSub hover:bg-neutral-fillTert hover:text-neutral-text'
    ]"
  >
    <svg
      :class="['w-4 h-4 flex-shrink-0', active ? 'text-blue-6' : 'text-neutral-textTert']"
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
