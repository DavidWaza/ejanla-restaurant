<template>
  <button
    type="button"
    data-slot="chip"
    :aria-pressed="active"
    :class="cn(chipVariants({ surface, active, size }), props.class)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import { chipVariants, type ChipVariants } from './chip-variants'

const props = withDefaults(
  defineProps<{
    active?: boolean
    surface?: ChipVariants['surface']
    size?: ChipVariants['size']
    class?: HTMLAttributes['class']
  }>(),
  { active: false, surface: 'light', size: 'default', class: undefined },
)
</script>
