<template>
  <section
    id="top"
    ref="root"
    class="grain relative isolate overflow-hidden bg-flow-s2 text-base-0"
    aria-labelledby="hero-title"
  >
    <!-- night-time kelp gradient + coal light from below -->
    <div
      class="absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_75%_65%,var(--flow-secondary)_0%,var(--flow-s2)_60%)]"
      aria-hidden="true"
    />
    <div
      class="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-[radial-gradient(60%_70%_at_70%_100%,rgb(240_104_29/0.22),transparent_70%)]"
      aria-hidden="true"
    />

    <!-- three.js canvas lives here; it spans the whole hero so embers drift behind the copy -->
    <div ref="stage" class="absolute inset-0 -z-10" />

    <div
      class="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-5 pt-[calc(var(--header-h)+2.5rem)] pb-24 sm:px-8 md:pb-32 lg:min-h-[min(100svh,960px)] lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-6 lg:pt-[calc(var(--header-h)+2.5rem)]"
    >
      <!-- copy -->
      <!-- min-w-0: the branch-chip scroller must not widen the grid column -->
      <div class="relative max-w-2xl min-w-0">
        <n-eyebrow surface="dark" class="motion-safe:animate-[rise-in_.7s_var(--ease-out-expo)_both]">
          {{ BRAND.motto }}
        </n-eyebrow>

        <h1
          id="hero-title"
          class="mt-5 font-display text-[clamp(2.9rem,8.4vw,6.4rem)] leading-[0.92] tracking-[-0.015em]"
        >
          <template v-for="(word, i) in headlineWords" :key="i">
          <span
            class="relative inline-block motion-safe:animate-[rise-in_.9s_var(--ease-out-expo)_both]"
            :class="word.accent && 'text-accent-500'"
            :style="{ animationDelay: `${120 + i * 70}ms` }"
          >{{ word.text }}<svg
              v-if="word.underline"
              class="absolute -bottom-[0.08em] left-0 h-[0.22em] w-full text-accent-500"
              viewBox="0 0 300 20"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M3 14C60 6 140 3 297 9"
                fill="none"
                stroke="currentColor"
                stroke-width="5"
                stroke-linecap="round"
                stroke-dasharray="320"
                stroke-dashoffset="320"
                class="motion-safe:animate-[draw_1s_.9s_ease-out_forwards] motion-reduce:[stroke-dashoffset:0]"
              />
            </svg></span>{{ ' ' }}
          </template>
        </h1>

        <p
          class="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-base-0/75 motion-safe:animate-[rise-in_.9s_.45s_var(--ease-out-expo)_both] md:text-lg"
        >
          {{ BRAND.intro }}
        </p>

        <!-- branch chooser -->
        <div class="mt-8 motion-safe:animate-[rise-in_.9s_.55s_var(--ease-out-expo)_both]">
          <p class="text-[0.7rem] font-bold tracking-[0.22em] text-base-0/50 uppercase">Choose your branch</p>
          <div class="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
            <n-chip
              v-for="b in BRANCHES"
              :key="b.id"
              surface="dark"
              :active="branchStore.branchId === b.id"
              @click="branchStore.select(b.id)"
            >
              <n-icon name="pin" />
              {{ b.name }}
            </n-chip>
          </div>
        </div>

        <div
          class="mt-8 flex flex-col gap-3 motion-safe:animate-[rise-in_.9s_.65s_var(--ease-out-expo)_both] sm:flex-row"
        >
          <n-button size="lg" href="#menu">
            Order Now
            <n-icon name="arrow-right" weight="bold" />
          </n-button>
          <n-button size="lg" color="cream" variant="outline" @click="ui.requestBooking()">
            <n-icon name="vip" />
            Book a Table / VIP Lounge
          </n-button>
        </div>

        <a
          :href="'#reviews'"
          class="mt-8 inline-flex items-center gap-3 text-sm text-base-0/70 transition-colors hover:text-base-0"
        >
          <span class="flex text-yellow-500" aria-hidden="true">
            <n-icon v-for="n in 4" :key="n" name="star" weight="fill" />
            <span class="relative">
              <n-icon name="star" weight="fill" class="text-base-0/25" />
              <span class="absolute inset-0 w-1/2 overflow-hidden"><n-icon name="star" weight="fill" /></span>
            </span>
          </span>
          <span>
            <strong class="font-semibold text-base-0">{{ RATING.score }}</strong> · {{ RATING.count }}
            {{ RATING.source }}
          </span>
        </a>
      </div>

      <!-- the board: the canvas draws the dish over this slot -->
      <div class="relative mx-auto mt-6 w-full max-w-[25rem] lg:mt-0 lg:mr-4 lg:max-w-[27rem]">
        <div ref="anchor" class="relative aspect-[3/4] w-[82%] sm:w-[78%] lg:w-[86%] mx-auto">
          <img
            v-if="fallback"
            :src="HERO_DISH.image"
            :alt="HERO_DISH.name"
            class="absolute inset-0 size-full -rotate-3 rounded-2xl object-cover shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"
          />
          <span v-else class="sr-only">{{ HERO_DISH.name }}: {{ HERO_DISH.sides }}</span>
        </div>

        <!-- hand-written annotation, like a chalkboard note -->
        <div
          class="pointer-events-none absolute -bottom-10 -left-1 max-w-[12rem] -rotate-6 transition-opacity duration-700 sm:-left-10 lg:bottom-14 lg:-left-44"
          :class="ready || fallback ? 'opacity-100' : 'opacity-0'"
          aria-hidden="true"
        >
          <p class="font-hand text-[1.7rem] leading-none text-accent-150">{{ HERO_DISH.name }}</p>
          <p class="mt-1 font-hand text-base leading-tight text-base-0/70">{{ HERO_DISH.sides.toLowerCase() }}</p>
          <svg class="absolute -top-14 left-24 h-14 w-20 text-accent-150" viewBox="0 0 80 56" fill="none">
            <path
              d="M4 52C14 30 34 14 72 8M72 8l-12-4M72 8l-7 10"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <div
          class="absolute -top-3 right-0 rotate-6 rounded-full bg-accent-500 px-3.5 py-1.5 text-[0.7rem] font-bold tracking-[0.18em] uppercase shadow-lg transition-all duration-700 sm:-right-2"
          :class="ready || fallback ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'"
        >
          {{ HERO_DISH.eyebrow }}
        </div>
      </div>
    </div>

    <n-torn-edge class="text-base-50" :seed="11" />
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { NButton, NChip, NEyebrow, NIcon, NTornEdge } from '@/components/n'
import { BRAND, HERO_DISH, RATING } from '@/features/brand/domain/brand'
import { BRANCHES } from '@/features/branches/domain/branches'
import { useBranchStore } from '@/stores/branch-store'
import { useUiStore } from '@/stores/ui-store'
import type { FireBoardScene } from '../../three/fire-board-scene'

const branchStore = useBranchStore()
const ui = useUiStore()

const headlineWords = [
  { text: 'The' },
  { text: 'Biggest' },
  { text: 'Fish', accent: true },
  { text: 'Plug', accent: true, underline: true },
  { text: 'in' },
  { text: 'Abuja' },
  { text: '&' },
  { text: 'Lagos' },
]

const root = ref<HTMLElement | null>(null)
const stage = ref<HTMLElement | null>(null)
const anchor = ref<HTMLElement | null>(null)
const ready = ref(false)
const fallback = ref(false)
let scene: FireBoardScene | null = null
let cancelled = false

onMounted(async () => {
  if (!stage.value || !anchor.value) return
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  try {
    // three.js is split into its own chunk and loaded after first paint
    const { createFireBoardScene } = await import('../../three/fire-board-scene')
    if (cancelled || !stage.value || !anchor.value) return
    scene = createFireBoardScene({
      container: stage.value,
      anchor: anchor.value,
      imageUrl: HERO_DISH.image,
      imageAspect: 962 / 1280,
      reducedMotion,
      onReady: () => (ready.value = true),
      onError: () => (fallback.value = true),
    })
  } catch {
    fallback.value = true
  }
})

onBeforeUnmount(() => {
  cancelled = true
  scene?.dispose()
})
</script>
