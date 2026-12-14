<template>
  <div data-slot="date-input" class="relative min-w-0">
    <n-input
      v-model="model"
      type="date"
      v-bind="$attrs"
      :class="cn('pr-10', !model && 'text-transparent focus:text-base-900', props.class)"
    />
    <!-- iOS shows nothing in an empty date field, and Chrome shows dd/mm/yyyy: give both a real hint -->
    <span
      v-if="!model"
      class="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[0.95rem] text-base-400"
      aria-hidden="true"
    >
      {{ placeholder }}
    </span>
    <n-icon
      name="calendar"
      class="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-base-500"
    />
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import NIcon from '../icon/NIcon.vue'
import NInput from './NInput.vue'

defineOptions({ inheritAttrs: false })

const model = defineModel<string>()
const props = withDefaults(defineProps<{ placeholder?: string; class?: HTMLAttributes['class'] }>(), {
  placeholder: 'Pick a date',
  class: undefined,
})
</script>
