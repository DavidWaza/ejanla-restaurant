<template>
  <div
    data-slot="segmented"
    role="radiogroup"
    :aria-label="label"
    :class="cn('grid gap-1 rounded-xl border border-base-150 bg-base-100/60 p-1', props.class)"
    :style="{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="radio"
      :aria-checked="model === option.value"
      :class="
        cn(
          'flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-semibold transition-all duration-200',
          model === option.value
            ? 'bg-base-0 text-base-900 shadow-[0_2px_10px_-4px_rgb(20_35_30/0.35)]'
            : 'text-base-500 hover:text-base-900',
        )
      "
      @click="model = option.value"
    >
      <n-icon v-if="option.icon" :name="option.icon" :class="model === option.value ? 'text-accent-500' : ''" />
      {{ option.label }}
    </button>
  </div>
</template>

<script setup lang="ts" generic="T extends string">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import type { IconName } from '@/utils/icons'
import NIcon from '../icon/NIcon.vue'

const model = defineModel<T>({ required: true })
const props = defineProps<{
  options: { value: T; label: string; icon?: IconName }[]
  label: string
  class?: HTMLAttributes['class']
}>()
</script>
