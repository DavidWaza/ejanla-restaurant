<template>
  <div class="space-y-1.5 text-sm">
    <div class="flex justify-between text-base-500">
      <span>Subtotal</span>
      <span class="tabular-nums">{{ estimate ? 'from ' : '' }}{{ formatNaira(subtotal) }}</span>
    </div>
    <div v-if="showDelivery" class="flex justify-between text-base-500">
      <span>Delivery fee</span>
      <span>Confirmed by branch</span>
    </div>
    <div class="flex items-baseline justify-between pt-1.5 text-base text-base-900">
      <span class="font-semibold">Total</span>
      <span class="font-display text-2xl tabular-nums">
        <span v-if="estimate" class="font-sans text-xs font-normal text-base-500">from </span>{{ formatNaira(subtotal) }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatNaira } from '@/utils/format'

withDefaults(defineProps<{ subtotal: number; estimate: boolean; showDelivery?: boolean }>(), {
  showDelivery: true,
})
</script>
