<template>
  <textarea
    v-model="model"
    data-slot="textarea"
    :rows="rows"
    :class="cn(controlVariants({ tone }), 'h-auto resize-none py-3 leading-relaxed', props.class)"
  />
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import { controlVariants, type ControlVariants } from './field-variants'

const model = defineModel<string>()
const props = withDefaults(
  defineProps<{ rows?: number; tone?: ControlVariants['tone']; class?: HTMLAttributes['class'] }>(),
  { rows: 3, tone: 'default', class: undefined },
)
</script>
