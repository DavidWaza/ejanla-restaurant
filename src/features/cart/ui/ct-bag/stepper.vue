<template>
  <ol class="flex items-center gap-2" aria-label="Checkout progress">
    <li v-for="(step, i) in CHECKOUT_STEPS" :key="step.id" class="flex items-center gap-2">
      <span
        class="grid size-6 place-items-center rounded-full border text-[0.7rem] font-bold transition-colors duration-300"
        :class="
          i < index
            ? 'border-accent-500 bg-accent-500 text-base-0'
            : i === index
              ? 'border-base-900 bg-base-900 text-base-0'
              : 'border-base-150 text-base-400'
        "
        :aria-current="i === index ? 'step' : undefined"
      >
        <n-icon v-if="i < index" name="check" weight="bold" />
        <template v-else>{{ i + 1 }}</template>
      </span>
      <span class="text-xs font-semibold" :class="i === index ? 'text-base-900' : 'text-base-400'">
        {{ step.label }}
      </span>
      <span v-if="i < CHECKOUT_STEPS.length - 1" class="h-px w-4 bg-base-150 sm:w-6" aria-hidden="true" />
    </li>
  </ol>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NIcon } from '@/components/n'
import { CHECKOUT_STEPS, type CheckoutStep } from '../../domain/order'

const props = defineProps<{ step: CheckoutStep }>()
const index = computed(() => {
  const i = CHECKOUT_STEPS.findIndex((s) => s.id === props.step)
  return i === -1 ? CHECKOUT_STEPS.length : i
})
</script>
