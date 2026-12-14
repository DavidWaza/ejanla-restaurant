<template>
  <section id="menu" class="paper relative pt-6 pb-16 md:pb-28" aria-labelledby="menu-title">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <header class="grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div v-reveal>
          <n-eyebrow>The Menu</n-eyebrow>
          <n-heading id="menu-title" class="mt-4 max-w-3xl"
            ><n-inline-photo :src="MENU_HEADLINE_PHOTOS.grilled" :tilt="-4" after=",">Fire-grilled</n-inline-photo
            >{{ ' ' }}
            <n-inline-photo :src="MENU_HEADLINE_PHOTOS.seafood" position="50% 62%" :tilt="3" after=","
              >seafood-loaded</n-inline-photo
            >
            never ordinary.</n-heading
          >
          <p class="mt-4 max-w-xl text-base-500">Prices in Naira and may vary slightly by branch.</p>
        </div>

        <div
          v-reveal="120"
          class="flex items-center gap-3 rounded-2xl border border-base-150 bg-base-0 p-3 pr-4 md:max-w-xs"
        >
          <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-600">
            <n-icon name="branch" size="1.3em" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-[0.7rem] font-bold tracking-[0.16em] text-base-400 uppercase">Ordering from</p>
            <n-select
              v-model="branchStore.branchId"
              size="sm"
              tone="subtle"
              class="h-8 bg-transparent px-0 font-semibold"
              aria-label="Branch to order from"
            >
              <option v-for="b in BRANCHES" :key="b.id" :value="b.id">{{ b.name }}</option>
            </n-select>
          </div>
        </div>
      </header>
    </div>

    <!-- phones: featured strip, one category at a time, dish sheet -->
    <m-menu-mobile v-if="!isWide" />

    <!-- tablets & desktop: sticky filter rail + full grid -->
    <template v-else>
    <div
      class="sticky top-[var(--header-h)] z-30 mt-8 border-y border-base-150/80 bg-base-50/90 backdrop-blur-md supports-[backdrop-filter]:bg-base-50/75"
    >
      <div class="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-3 sm:px-8 lg:flex-row lg:items-center lg:gap-4">
        <label class="relative block lg:w-72 lg:shrink-0">
          <span class="sr-only">Search the menu</span>
          <n-icon name="search" class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-base-400" />
          <n-input
            v-model="query"
            type="search"
            size="sm"
            placeholder="Search tilapia, platters, cocktails…"
            class="rounded-full pl-10"
          />
        </label>
        <div
          class="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
          role="toolbar"
          aria-label="Menu categories"
        >
          <n-chip
            v-for="c in categoryOptions"
            :key="c.id"
            size="sm"
            :active="activeCategory === c.id"
            @click="pick(c.id)"
          >
            {{ c.name }}
            <span class="text-[0.7rem] opacity-60 tabular-nums">{{ categoryCounts.get(c.id) }}</span>
          </n-chip>
        </div>
      </div>
    </div>

    <div ref="listTop" class="mx-auto max-w-7xl scroll-mt-40 px-5 sm:px-8">
      <p class="sr-only" aria-live="polite">{{ resultCount }} dishes shown</p>

      <div v-for="group in groups" :key="group.category.id" class="mt-12 first:mt-10">
        <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-base-150 pb-3">
          <h3 class="font-display text-2xl text-base-900 md:text-3xl">{{ group.category.name }}</h3>
          <p v-if="group.category.note" class="font-hand text-lg text-accent-600">{{ group.category.note }}</p>
        </div>
        <div class="mt-5 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          <m-menu-card
            v-for="(item, i) in group.items"
            :key="item.id"
            v-reveal="(i % 3) * 70"
            :item="item"
          />
        </div>
      </div>

      <div v-if="!groups.length" class="mt-14 rounded-2xl border border-dashed border-base-150 p-10 text-center">
        <n-icon name="fish" size="2.5rem" class="mx-auto text-base-400" />
        <p class="mt-3 font-display text-2xl">Nothing on the grill matches “{{ query }}”.</p>
        <n-button color="ink" variant="outline" size="sm" class="mt-5" @click="reset">Clear search</n-button>
      </div>
    </div>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { NButton, NChip, NEyebrow, NHeading, NIcon, NInlinePhoto, NInput, NSelect } from '@/components/n'
import { BRANCHES } from '@/features/branches/domain/branches'
import { useBranchStore } from '@/stores/branch-store'
import { vReveal } from '@/utils/reveal'
import { useMediaQuery } from '@/utils/use-media-query'
import { useMenuBrowser, type CategoryFilter } from '../../application/use-menu-browser'
import { MENU_CATEGORIES, MENU_HEADLINE_PHOTOS } from '../../domain/menu'
import MMenuCard from './card.vue'
import MMenuMobile from './mobile.vue'

const branchStore = useBranchStore()
/** Matches the `md` breakpoint in tailwind.css. */
const isWide = useMediaQuery('(min-width: 48rem)')
const { activeCategory, query, groups, resultCount, categoryCounts, selectCategory, reset } = useMenuBrowser()

const categoryOptions = computed<{ id: CategoryFilter; name: string }[]>(() => [
  { id: 'all', name: 'All' },
  ...MENU_CATEGORIES.map((c) => ({ id: c.id, name: c.name })),
])

const listTop = ref<HTMLElement | null>(null)

function pick(id: CategoryFilter) {
  selectCategory(id)
  // keep the user's eye on the list, not wherever the page happened to be
  const top = listTop.value?.getBoundingClientRect().top ?? 0
  if (top < 0) listTop.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>
