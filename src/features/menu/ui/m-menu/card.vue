<template>
  <article
    class="group relative flex gap-4 rounded-2xl border border-base-150 bg-base-0 p-3 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-base-400/60 hover:shadow-[0_18px_40px_-24px_rgb(20_35_30/0.45)] md:flex-col md:gap-0 md:p-0"
    :class="qty > 0 && 'border-accent-150! ring-1 ring-accent-150'"
  >
    <div
      class="relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl bg-base-100 sm:w-32 md:aspect-[4/3] md:w-full md:rounded-none md:rounded-t-2xl"
    >
      <img
        :src="item.image"
        :alt="name"
        loading="lazy"
        decoding="async"
        width="480"
        height="360"
        class="size-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
      />
      <div v-if="tags.length" class="absolute top-2 left-2 hidden flex-wrap gap-1 md:flex">
        <n-tag v-for="t in tags" :key="t" :tone="MENU_TAGS[t].tone" class="shadow-sm">{{ MENU_TAGS[t].label }}</n-tag>
      </div>
      <span
        v-if="qty > 0"
        class="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-accent-500 text-xs font-bold text-base-0 shadow-md md:size-8 md:text-sm"
      >
        {{ qty }}
      </span>
    </div>

    <div class="flex min-w-0 flex-1 flex-col md:p-5 md:pt-4">
      <div v-if="tags.length" class="mb-1.5 flex flex-wrap gap-1 md:hidden">
        <n-tag v-for="t in tags" :key="t" :tone="MENU_TAGS[t].tone" class="px-2 text-[0.62rem]">
          {{ MENU_TAGS[t].label }}
        </n-tag>
      </div>
      <h4 class="font-display text-[1.2rem] leading-tight text-base-900 md:text-[1.4rem]">{{ name }}</h4>
      <p v-if="item.description" class="mt-1.5 line-clamp-2 text-sm leading-snug text-base-500 md:line-clamp-3">
        {{ item.description }}
      </p>

      <div class="mt-auto flex items-end justify-between gap-2 pt-3 md:pt-5">
        <p class="text-[0.95rem] font-bold text-base-900 tabular-nums md:text-lg">
          {{ price }}
        </p>
        <m-menu-add-control :item="item" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NTag } from '@/components/n'
import { useCartStore } from '@/stores/cart-store'
import { displayName, formatPriceRange } from '@/utils/format'
import type { MenuItem } from '../../domain/menu'
import { MENU_TAGS, VISIBLE_TAGS } from '../../domain/tags'
import MMenuAddControl from './add-control.vue'

const props = defineProps<{ item: MenuItem }>()
const cart = useCartStore()

const name = computed(() => displayName(props.item.name))
const price = computed(() => formatPriceRange(props.item.price, props.item.priceMax))
const tags = computed(() => props.item.tags.filter((t) => VISIBLE_TAGS.includes(t)))
const qty = computed(() => cart.qtyOf(props.item.id))
</script>
