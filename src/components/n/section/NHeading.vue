<template>
  <component
    :is="as"
    data-slot="heading"
    :class="
      cn(
        'font-display tracking-[-0.01em] text-balance',
        size === 'xl' && 'text-[clamp(2.6rem,7vw,5.6rem)]',
        size === 'lg' && 'text-[clamp(2.1rem,4.6vw,3.75rem)]',
        size === 'md' && 'text-[clamp(1.6rem,3vw,2.25rem)]',
        // after the size: tailwind-merge drops a leading-* that precedes a text-* size
        'leading-[1.02]',
        props.class,
      )
    "
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

const props = withDefaults(
  defineProps<{ as?: 'h1' | 'h2' | 'h3'; size?: 'xl' | 'lg' | 'md'; class?: HTMLAttributes['class'] }>(),
  { as: 'h2', size: 'lg', class: undefined },
)
</script>
