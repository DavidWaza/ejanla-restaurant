<template>
  <n-quantity
    v-if="qty > 0"
    :value="qty"
    :item-name="name"
    size="sm"
    @increment="cart.add(item.id)"
    @decrement="cart.decrement(item.id)"
  />
  <n-button
    v-else-if="compact"
    size="icon"
    class="size-9"
    :aria-label="`Add ${name} to bag`"
    @click="cart.add(item.id)"
  >
    <n-icon name="plus" weight="bold" />
  </n-button>
  <n-button v-else size="sm" :aria-label="`Add ${name} to bag`" @click="cart.add(item.id)">
    <n-icon name="plus" weight="bold" />
    Add
  </n-button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NButton, NIcon, NQuantity } from '@/components/n'
import { useCartStore } from '@/stores/cart-store'
import { displayName } from '@/utils/format'
import type { MenuItem } from '../../domain/menu'

/** "+ Add" that becomes a − n + stepper once the dish is in the bag. */
const props = withDefaults(defineProps<{ item: MenuItem; compact?: boolean }>(), { compact: false })
const cart = useCartStore()
const name = computed(() => displayName(props.item.name))
const qty = computed(() => cart.qtyOf(props.item.id))
</script>
