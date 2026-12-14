<template>
  <header
    data-slot="sheet-header"
    :class="cn('flex shrink-0 items-center gap-3 border-b border-base-150 px-5 py-4', props.class)"
  >
    <slot />
  </header>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>
