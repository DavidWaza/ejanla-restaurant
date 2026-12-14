<template>
  <li class="flex items-center gap-3 py-3">
    <button
      type="button"
      class="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-left active:opacity-70"
      :aria-label="`${name}, ${price}. View details`"
      @click="emit('open', item)"
    >
      <span class="relative shrink-0">
        <img
          :src="item.image"
          alt=""
          loading="lazy"
          decoding="async"
          width="80"
          height="80"
          class="size-[4.75rem] rounded-xl bg-base-100 object-cover"
        />
        <span
          v-if="tag"
          class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full px-1.5 py-px text-[0.55rem] font-bold tracking-wide whitespace-nowrap uppercase ring-2 ring-base-50"
          :class="[TONE_CLASSES[MENU_TAGS[tag].tone].bg, TONE_CLASSES[MENU_TAGS[tag].tone].fg]"
        >
          {{ MENU_TAGS[tag].label }}
        </span>
      </span>
      <span class="min-w-0 flex-1">
        <span class="block truncate font-display text-[1.08rem] leading-tight text-base-900">{{ name }}</span>
        <span v-if="item.description" class="mt-0.5 block truncate text-[0.8rem] text-base-500">
          {{ item.description }}
        </span>
        <span class="mt-1 block text-sm font-bold text-base-900 tabular-nums">{{ price }}</span>
      </span>
    </button>
    <m-menu-add-control :item="item" compact />
  </li>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { TONE_CLASSES } from '@/components/n/tag/tone'
import { displayName, formatPriceRange } from '@/utils/format'
import type { MenuItem } from '../../domain/menu'
import { MENU_TAGS, VISIBLE_TAGS } from '../../domain/tags'
import MMenuAddControl from './add-control.vue'

const props = defineProps<{ item: MenuItem }>()
const emit = defineEmits<{ open: [item: MenuItem] }>()

const name = computed(() => displayName(props.item.name))
const price = computed(() => formatPriceRange(props.item.price, props.item.priceMax))
/** One badge is enough at this size. */
const tag = computed(() => props.item.tags.find((t) => VISIBLE_TAGS.includes(t)))
</script>
