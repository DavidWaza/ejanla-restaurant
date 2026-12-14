<template>
  <label
    data-slot="label"
    :for="props.for"
    :class="cn('text-[0.72rem] font-semibold tracking-[0.14em] text-base-500 uppercase', props.class)"
  >
    <slot />
    <span v-if="optional" class="ml-1 tracking-normal normal-case text-base-400">(optional)</span>
  </label>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

const props = defineProps<{ for?: string; optional?: boolean; class?: HTMLAttributes['class'] }>()
</script>
