<template>
  <span
    data-slot="tag"
    :class="
      cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.72rem] font-semibold tracking-wide uppercase',
        t.fg,
        t.bg,
        t.bd,
        props.class,
      )
    "
  >
    <span v-if="dot" :class="cn('size-1.5 rounded-full', t.dot, pulse && 'animate-pulse')" />
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import { TONE_CLASSES, type Tone } from './tone'

const props = withDefaults(
  defineProps<{ tone?: Tone; dot?: boolean; pulse?: boolean; class?: HTMLAttributes['class'] }>(),
  { tone: 'muted', dot: false, pulse: false, class: undefined },
)

const t = computed(() => TONE_CLASSES[props.tone])
</script>
