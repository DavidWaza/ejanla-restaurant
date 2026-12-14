<template>
  <div data-slot="sheet-body" :class="cn('min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5', props.class)">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>
