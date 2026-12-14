<template>
  <p
    data-slot="eyebrow"
    :class="
      cn(
        'inline-flex items-center gap-2.5 text-[0.72rem] font-bold tracking-[0.22em] uppercase',
        surface === 'dark' ? 'text-accent-150' : 'text-accent-600',
        props.class,
      )
    "
  >
    <!-- a tiny flame stroke instead of the usual dash -->
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true" class="-mt-0.5">
      <path
        d="M7 15c3.3 0 5.5-2.2 5.5-5.2 0-2.6-1.6-4-2.6-5.4-.3 1.4-1 2.2-1.9 2.6C8.4 4.5 7.6 2.2 5 1c.4 2.6-.8 4.2-2 5.6C2 7.8 1.5 8.8 1.5 10 1.5 13 3.7 15 7 15Z"
        fill="currentColor"
      />
    </svg>
    <slot />
  </p>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

const props = withDefaults(defineProps<{ surface?: 'light' | 'dark'; class?: HTMLAttributes['class'] }>(), {
  surface: 'light',
  class: undefined,
})
</script>
