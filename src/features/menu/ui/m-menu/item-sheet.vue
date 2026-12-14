<template>
  <n-sheet v-model:open="open" :label="shown ? name : 'Dish details'">
    <template v-if="shown">
      <div class="relative shrink-0">
        <img :src="shown.image" :alt="name" class="aspect-[4/3] max-h-[38dvh] w-full bg-base-100 object-cover" />
        <n-button
          color="cream"
          size="icon"
          class="absolute top-3 right-3 shadow-md"
          aria-label="Close dish details"
          @click="open = false"
        >
          <n-icon name="close" weight="bold" />
        </n-button>
      </div>

      <n-sheet-body class="pt-4">
        <div v-if="tags.length" class="flex flex-wrap gap-1.5">
          <n-tag v-for="t in tags" :key="t" :tone="MENU_TAGS[t].tone">{{ MENU_TAGS[t].label }}</n-tag>
        </div>
        <h2 class="mt-2 font-display text-[1.9rem] leading-[1.05]">{{ name }}</h2>
        <p class="mt-1 text-lg font-bold tabular-nums">{{ formatPriceRange(shown.price, shown.priceMax) }}</p>
        <p v-if="shown.description" class="mt-3 leading-relaxed text-base-550">{{ shown.description }}</p>
        <p v-if="category?.note" class="mt-3 font-hand text-lg leading-snug text-accent-600">{{ category.note }}</p>
        <p class="mt-4 text-xs text-base-400">
          {{ category?.name }} · Prices in Naira and may vary slightly by branch.
        </p>
      </n-sheet-body>

      <n-sheet-footer class="flex items-center gap-3">
        <n-quantity
          :value="count"
          :item-name="name"
          :removable="false"
          @increment="count = Math.min(20, count + 1)"
          @decrement="count = Math.max(1, count - 1)"
        />
        <n-button class="flex-1" size="lg" @click="addAndClose">
          Add · {{ shown.priceMax ? 'from ' : '' }}{{ formatNaira(shown.price * count) }}
        </n-button>
      </n-sheet-footer>
    </template>
  </n-sheet>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { NButton, NIcon, NQuantity, NSheet, NSheetBody, NSheetFooter, NTag } from '@/components/n'
import { useCartStore } from '@/stores/cart-store'
import { displayName, formatNaira, formatPriceRange } from '@/utils/format'
import { MENU_CATEGORIES, type MenuItem } from '../../domain/menu'
import { MENU_TAGS, VISIBLE_TAGS } from '../../domain/tags'

/** Full dish view. Lets list rows stay compact without hiding anything. */
const item = defineModel<MenuItem | null>('item', { required: true })
const cart = useCartStore()

// keep rendering the last dish while the sheet animates closed
const shown = ref<MenuItem | null>(null)
const count = ref(1)
watch(item, (next) => {
  if (!next) return
  shown.value = next
  count.value = 1
})

const open = computed({
  get: () => item.value !== null,
  set: (value) => {
    if (!value) item.value = null
  },
})

const name = computed(() => (shown.value ? displayName(shown.value.name) : ''))
const tags = computed(() => shown.value?.tags.filter((t) => VISIBLE_TAGS.includes(t)) ?? [])
const category = computed(() => MENU_CATEGORIES.find((c) => c.id === shown.value?.category))

function addAndClose() {
  if (!shown.value) return
  for (let i = 0; i < count.value; i++) cart.add(shown.value.id)
  open.value = false
}
</script>
