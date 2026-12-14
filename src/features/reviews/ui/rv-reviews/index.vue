<template>
  <section
    id="reviews"
    class="relative overflow-hidden bg-base-0 py-20 md:py-28"
    aria-labelledby="reviews-title"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <div v-reveal>
        <n-eyebrow>{{ REVIEWS_COPY.eyebrow }}</n-eyebrow>
        <n-heading id="reviews-title" class="mt-4">{{ REVIEWS_COPY.title }}</n-heading>
        <div class="mt-8 flex items-end gap-4">
          <span class="font-display text-[6.5rem] leading-[0.8] text-base-900">4.5</span>
          <div class="pb-1">
            <span class="flex text-yellow-500" aria-hidden="true">
              <n-icon v-for="n in 4" :key="n" name="star" weight="fill" size="1.3em" />
              <span class="relative">
                <n-icon name="star" weight="fill" size="1.3em" class="text-base-150" />
                <span class="absolute inset-0 w-1/2 overflow-hidden"><n-icon name="star" weight="fill" size="1.3em" /></span>
              </span>
            </span>
            <p class="mt-1 text-sm text-base-500">{{ REVIEWS_COPY.rating }}</p>
          </div>
        </div>
      </div>

      <div v-reveal="120" class="relative">
        <n-icon name="quote" weight="fill" size="7rem" class="absolute -top-10 -left-2 text-accent-100" />
        <div class="relative min-h-[15rem] sm:min-h-[13rem]" aria-live="polite">
          <transition
            mode="out-in"
            enter-active-class="transition duration-500 ease-[var(--ease-out-expo)]"
            enter-from-class="opacity-0 translate-y-4"
            leave-active-class="transition duration-200"
            leave-to-class="opacity-0 -translate-y-2"
          >
            <blockquote :key="current.id" class="relative">
              <p class="text-[0.72rem] font-bold tracking-[0.2em] text-accent-600 uppercase">{{ current.title }}</p>
              <p class="mt-4 font-display text-[clamp(1.5rem,3vw,2.35rem)] leading-[1.15] text-base-900">
                {{ current.body }}
              </p>
              <footer class="mt-5 text-sm text-base-500">Diner highlight · {{ current.branchLabel }}</footer>
            </blockquote>
          </transition>
        </div>

        <div class="mt-8 flex items-center gap-4">
          <div class="flex gap-2" role="tablist" aria-label="Review highlights">
            <button
              v-for="(r, i) in REVIEW_HIGHLIGHTS"
              :key="r.id"
              type="button"
              role="tab"
              :aria-selected="i === index"
              :aria-label="r.title"
              class="h-2 rounded-full transition-all duration-500"
              :class="i === index ? 'w-10 bg-accent-500' : 'w-2 bg-base-150 hover:bg-base-400'"
              @click="index = i"
            />
          </div>
          <div class="ml-auto flex gap-2">
            <n-button color="ink" variant="outline" size="icon" aria-label="Previous highlight" @click="step(-1)">
              <n-icon name="prev" weight="bold" />
            </n-button>
            <n-button color="ink" variant="outline" size="icon" aria-label="Next highlight" @click="step(1)">
              <n-icon name="next" weight="bold" />
            </n-button>
          </div>
        </div>
        <p class="mt-8 text-xs text-base-400">{{ REVIEWS_COPY.disclaimer }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { NButton, NEyebrow, NHeading, NIcon } from '@/components/n'
import { vReveal } from '@/utils/reveal'
import { REVIEW_HIGHLIGHTS, REVIEWS_COPY, type ReviewHighlight } from '../../domain/highlights'

const index = ref(0)
const paused = ref(false)
const current = computed(() => REVIEW_HIGHLIGHTS[index.value] as ReviewHighlight)

function step(delta: number) {
  const n = REVIEW_HIGHLIGHTS.length
  index.value = (index.value + delta + n) % n
}

let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => !paused.value && step(1), 6500)
})
onBeforeUnmount(() => clearInterval(timer))
</script>
