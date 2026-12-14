<template>
  <div data-slot="select" class="relative">
    <select v-model="model" :class="cn(controlVariants({ size, tone }), 'appearance-none pr-10', props.class)">
      <slot />
    </select>
    <n-icon name="caret-down" class="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-base-500" />
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import NIcon from '../icon/NIcon.vue'
import { controlVariants, type ControlVariants } from './field-variants'

const model = defineModel<string | number>()
const props = defineProps<{
  size?: ControlVariants['size']
  tone?: ControlVariants['tone']
  class?: HTMLAttributes['class']
}>()
</script>
