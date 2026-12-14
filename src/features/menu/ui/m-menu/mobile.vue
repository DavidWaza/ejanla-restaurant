<template>
  <div class="pb-6">
    <!-- featured: the dishes the menu itself flags, one swipe away -->
    <div v-if="!query" class="mt-8">
      <div class="flex items-baseline justify-between px-5">
        <h3 class="font-display text-2xl">Featured</h3>
        <span class="text-xs text-base-400">{{ featured.length }} dishes · swipe</span>
      </div>
      <div class="no-scrollbar mt-3 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1">
        <article
          v-for="item in featured"
          :key="item.id"
          class="relative flex w-[64%] max-w-64 shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-base-150 bg-base-0"
        >
          <button type="button" class="block text-left active:opacity-80" :aria-label="`View ${displayName(item.name)}`" @click="selected = item">
            <img
              :src="item.image"
              alt=""
              loading="lazy"
              decoding="async"
              class="aspect-[4/3] w-full bg-base-100 object-cover"
            />
            <span class="block truncate px-3 pt-2.5 font-display text-lg leading-tight">{{ displayName(item.name) }}</span>
          </button>
          <div class="mt-auto flex items-center justify-between gap-2 px-3 pt-1.5 pb-3">
            <span class="text-sm font-bold tabular-nums">{{ formatPriceRange(item.price, item.priceMax) }}</span>
            <m-menu-add-control :item="item" compact />
          </div>
        </article>
      </div>
    </div>

    <!-- sticky search + categories -->
    <div
      ref="rail"
      class="sticky top-[var(--header-h)] z-30 mt-6 border-y border-base-150/80 bg-base-50/90 backdrop-blur-md supports-[backdrop-filter]:bg-base-50/80"
    >
      <div class="space-y-2.5 px-5 py-2.5">
        <label class="relative block">
          <span class="sr-only">Search the menu</span>
          <n-icon name="search" class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-base-400" />
          <n-input
            v-model="query"
            type="search"
            size="sm"
            enterkeyhint="search"
            placeholder="Search the whole menu"
            class="rounded-full pr-10 pl-10"
          />
          <button
            v-if="query"
            type="button"
            class="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-base-100 text-base-500"
            aria-label="Clear search"
            @click="query = ''"
          >
            <n-icon name="close" weight="bold" size="0.85em" />
          </button>
        </label>
        <div
          v-show="!query"
          ref="chipRow"
          class="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5"
          role="tablist"
          aria-label="Menu categories"
        >
          <n-chip
            v-for="c in MENU_CATEGORIES"
            :key="c.id"
            :data-cat="c.id"
            size="sm"
            role="tab"
            :aria-selected="activeId === c.id"
            :active="activeId === c.id"
            @click="goTo(c.id)"
          >
            {{ shortName(c.name) }}
            <span class="text-[0.7rem] tabular-nums opacity-60">{{ itemsIn(c.id).length }}</span>
          </n-chip>
        </div>
      </div>
    </div>

    <!-- search results: one flat list -->
    <div v-if="query" class="px-5">
      <p class="pt-4 text-xs font-semibold tracking-[0.14em] text-base-400 uppercase" aria-live="polite">
        {{ pluralise(searchResults.length, 'dish', 'dishes') }} found
      </p>
      <ul v-if="searchResults.length" class="divide-y divide-base-150">
        <m-menu-row v-for="item in searchResults" :key="item.id" :item="item" @open="selected = $event" />
      </ul>
      <div v-else class="py-12 text-center">
        <n-icon name="fish" size="2.25rem" class="mx-auto text-base-400" />
        <p class="mt-3 font-display text-xl">Nothing on the grill matches “{{ query }}”.</p>
        <n-button color="ink" variant="outline" size="sm" class="mt-4" @click="query = ''">Clear search</n-button>
      </div>
    </div>

    <!-- one category at a time; swipe sideways to move between them -->
    <div
      v-else
      ref="panel"
      class="overflow-hidden px-5"
      role="tabpanel"
      :aria-label="category.name"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <transition
        mode="out-in"
        enter-active-class="transition duration-300 ease-[var(--ease-out-expo)]"
        :enter-from-class="direction > 0 ? 'opacity-0 translate-x-10' : 'opacity-0 -translate-x-10'"
        leave-active-class="transition duration-150 ease-in"
        :leave-to-class="direction > 0 ? 'opacity-0 -translate-x-6' : 'opacity-0 translate-x-6'"
      >
        <div :key="category.id">
          <div class="flex items-baseline justify-between gap-3 pt-5">
            <h3 class="font-display text-[1.6rem] leading-tight">{{ category.name }}</h3>
            <span class="shrink-0 text-xs text-base-400 tabular-nums">{{ index + 1 }} / {{ MENU_CATEGORIES.length }}</span>
          </div>
          <p v-if="category.note" class="mt-1 font-hand text-[1.05rem] leading-snug text-accent-600">
            {{ category.note }}
          </p>

          <ul class="mt-1 divide-y divide-base-150">
            <m-menu-row v-for="item in visibleItems" :key="item.id" :item="item" @open="selected = $event" />
          </ul>

          <button
            v-if="hiddenCount > 0"
            type="button"
            class="mt-1 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-base-150 py-3 text-sm font-semibold text-base-600 active:bg-base-100"
            @click="expanded.add(category.id)"
          >
            Show {{ hiddenCount }} more
            <n-icon name="caret-down" />
          </button>
          <button
            v-else-if="isExpanded && allItems.length > PREVIEW"
            type="button"
            class="mt-1 w-full py-3 text-sm font-semibold text-base-500"
            @click="collapse"
          >
            Show less
          </button>

          <!-- move on without scrolling back up -->
          <div class="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              class="flex min-h-14 items-center gap-2 rounded-xl bg-base-100 px-3 text-left text-sm disabled:opacity-0"
              :disabled="index === 0"
              @click="step(-1)"
            >
              <n-icon name="arrow-left" class="shrink-0 text-base-500" />
              <span class="min-w-0">
                <span class="block text-[0.65rem] font-bold tracking-[0.14em] text-base-400 uppercase">Previous</span>
                <span class="block truncate font-semibold">{{ prev && shortName(prev.name) }}</span>
              </span>
            </button>
            <button
              type="button"
              class="flex min-h-14 items-center justify-end gap-2 rounded-xl bg-base-900 px-3 text-right text-sm text-base-0 disabled:opacity-0"
              :disabled="index === MENU_CATEGORIES.length - 1"
              @click="step(1)"
            >
              <span class="min-w-0">
                <span class="block text-[0.65rem] font-bold tracking-[0.14em] text-base-0/50 uppercase">Next</span>
                <span class="block truncate font-semibold">{{ next && shortName(next.name) }}</span>
              </span>
              <n-icon name="arrow-right" class="shrink-0 text-accent-500" />
            </button>
          </div>
        </div>
      </transition>
    </div>

    <m-menu-item-sheet v-model:item="selected" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { NButton, NChip, NIcon, NInput } from '@/components/n'
import { displayName, formatPriceRange, pluralise } from '@/utils/format'
import { useMenuBrowser } from '../../application/use-menu-browser'
import { MENU_CATEGORIES, type MenuCategory, type MenuCategoryId, type MenuItem } from '../../domain/menu'
import MMenuAddControl from './add-control.vue'
import MMenuItemSheet from './item-sheet.vue'
import MMenuRow from './row.vue'

/** Rows shown per category before "Show more". */
const PREVIEW = 4

const { query, searchResults, featured, itemsIn } = useMenuBrowser()

const activeId = ref<MenuCategoryId>(MENU_CATEGORIES[0]?.id ?? 'grilled-fish')
const direction = ref(1)
const expanded = reactive(new Set<MenuCategoryId>())
const selected = ref<MenuItem | null>(null)

const index = computed(() => MENU_CATEGORIES.findIndex((c) => c.id === activeId.value))
const category = computed(() => MENU_CATEGORIES[index.value] as MenuCategory)
const prev = computed(() => MENU_CATEGORIES[index.value - 1])
const next = computed(() => MENU_CATEGORIES[index.value + 1])

const allItems = computed(() => itemsIn(activeId.value))
const isExpanded = computed(() => expanded.has(activeId.value))
const visibleItems = computed(() => (isExpanded.value ? allItems.value : allItems.value.slice(0, PREVIEW)))
const hiddenCount = computed(() => allItems.value.length - visibleItems.value.length)

/** "Platters & Seafood Specials" is too long for a chip; the heading keeps the full name. */
function shortName(name: string): string {
  return name.replace(' & Seafood Specials', '').replace(' & Nigerian Mains', '').replace('Signature ', '')
}

const panel = ref<HTMLElement | null>(null)
const rail = ref<HTMLElement | null>(null)
const chipRow = ref<HTMLElement | null>(null)

async function goTo(id: MenuCategoryId) {
  if (id === activeId.value) return
  const target = MENU_CATEGORIES.findIndex((c) => c.id === id)
  direction.value = target > index.value ? 1 : -1
  activeId.value = id
  await nextTick()
  revealPanelTop()
}

/** If the category heading is tucked under the sticky rail, scroll it back into view. */
function revealPanelTop() {
  const railBottom = rail.value?.getBoundingClientRect().bottom ?? 0
  const panelTop = panel.value?.getBoundingClientRect().top ?? 0
  if (panelTop < railBottom) {
    window.scrollBy({ top: panelTop - railBottom, behavior: 'smooth' })
  }
}

function step(delta: number) {
  const target = MENU_CATEGORIES[index.value + delta]
  if (target) void goTo(target.id)
}

function collapse() {
  expanded.delete(activeId.value)
  void nextTick(revealPanelTop)
}

// keep the active chip centred in its row
watch(activeId, async (id) => {
  await nextTick()
  const row = chipRow.value
  const chip = row?.querySelector<HTMLElement>(`[data-cat="${id}"]`)
  if (row && chip) {
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.clientWidth) / 2, behavior: 'smooth' })
  }
})

// horizontal swipe on the list changes category; vertical scrolling is untouched
let startX = 0
let startY = 0
function onTouchStart(e: TouchEvent) {
  const t = e.touches[0]
  if (!t) return
  startX = t.clientX
  startY = t.clientY
}
function onTouchEnd(e: TouchEvent) {
  const t = e.changedTouches[0]
  if (!t) return
  const dx = t.clientX - startX
  const dy = t.clientY - startY
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) step(dx < 0 ? 1 : -1)
}
</script>
