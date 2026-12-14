<template>
  <div
    data-slot="quantity"
    :class="
      cn(
        'inline-flex items-center rounded-full border border-base-900 bg-base-900 text-base-0',
        size === 'sm' ? 'h-8' : 'h-10',
        props.class,
      )
    "
  >
    <button
      type="button"
      :aria-label="`Remove one ${itemName}`"
      :class="cn('grid h-full place-items-center rounded-full hover:bg-base-0/10', size === 'sm' ? 'w-8' : 'w-10')"
      @click="emit('decrement')"
    >
      <n-icon :name="value <= 1 && removable ? 'remove' : 'minus'" weight="bold" />
    </button>
    <span
      :key="value"
      aria-live="polite"
      class="min-w-6 text-center text-sm font-bold tabular-nums motion-safe:animate-[bump_.3s_ease-out]"
    >
      {{ value }}
    </span>
    <button
      type="button"
      :aria-label="`Add one more ${itemName}`"
      :class="cn('grid h-full place-items-center rounded-full hover:bg-base-0/10', size === 'sm' ? 'w-8' : 'w-10')"
      @click="emit('increment')"
    >
      <n-icon name="plus" weight="bold" />
    </button>
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import NIcon from '../icon/NIcon.vue'

const props = withDefaults(
  defineProps<{
    value: number
    itemName: string
    size?: 'sm' | 'default'
    /** Show a bin instead of a minus when the next tap removes the line. */
    removable?: boolean
    class?: HTMLAttributes['class']
  }>(),
  { size: 'default', removable: true, class: undefined },
)

const emit = defineEmits<{ increment: []; decrement: [] }>()
</script>
