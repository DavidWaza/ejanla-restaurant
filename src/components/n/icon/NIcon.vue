<template>
  <component
    :is="ICONS[name]"
    data-slot="icon"
    :size="size"
    :weight="weight"
    :class="cn('shrink-0', props.class)"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import { ICONS, type IconName } from '@/utils/icons'

const props = withDefaults(
  defineProps<{
    name: IconName
    size?: number | string
    weight?: 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone'
    class?: HTMLAttributes['class']
  }>(),
  { size: '1.15em', weight: 'regular', class: undefined },
)
</script>
