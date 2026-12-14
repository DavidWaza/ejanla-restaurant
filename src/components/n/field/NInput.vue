<template>
  <input v-model="model" data-slot="input" :class="cn(controlVariants({ size, tone }), props.class)" />
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import { controlVariants, type ControlVariants } from './field-variants'

const model = defineModel<string | number>()
const props = defineProps<{
  size?: ControlVariants['size']
  tone?: ControlVariants['tone']
  class?: HTMLAttributes['class']
}>()
</script>
