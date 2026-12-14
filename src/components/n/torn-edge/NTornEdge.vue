<template>
  <svg
    data-slot="torn-edge"
    aria-hidden="true"
    viewBox="0 0 1200 56"
    preserveAspectRatio="none"
    :class="
      cn(
        'pointer-events-none absolute inset-x-0 z-10 block h-7 w-full md:h-12',
        edge === 'bottom' ? '-bottom-px' : '-top-px -scale-y-100',
        props.class,
      )
    "
  >
    <!-- fibre layer: a paler, slightly higher tear behind the main one -->
    <path :d="paths.fibre" fill="currentColor" opacity="0.45" />
    <path :d="paths.main" fill="currentColor" />
  </svg>
</template>

<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

/**
 * A hand-torn paper edge. Put it inside a `relative` section and give it the
 * colour of the NEXT section: `<n-torn-edge class="text-base-50" />`.
 * Deterministic per `seed`, so it never shifts between renders.
 */
const props = withDefaults(
  defineProps<{ edge?: 'top' | 'bottom'; seed?: number; class?: HTMLAttributes['class'] }>(),
  { edge: 'bottom', seed: 7, class: undefined },
)

function rng(seed: number) {
  let s = seed * 9301 + 49297
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function tear(seed: number, base: number, amp: number) {
  const rand = rng(seed)
  let d = `M0 56 L0 ${base}`
  let x = 0
  let y = base
  while (x < 1200) {
    x += 8 + rand() * 26
    // a slow drift plus sharp jitter reads as fibre, not as a zigzag
    y = Math.min(54, Math.max(4, y + (rand() - 0.5) * amp + (base - y) * 0.25))
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d} L1200 56 Z`
}

const paths = computed(() => ({
  main: tear(props.seed, 30, 22),
  fibre: tear(props.seed + 3, 20, 16),
}))
</script>
