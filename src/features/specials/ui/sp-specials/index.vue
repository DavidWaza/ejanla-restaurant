<template>
  <section
    id="specials"
    class="grain relative overflow-hidden bg-flow-primary pt-20 pb-24 text-base-0 md:pt-28 md:pb-32"
    aria-labelledby="specials-title"
  >
    <n-torn-edge edge="top" class="text-base-50" :seed="23" />
    <div
      class="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(240_104_29/0.18),transparent_65%)]"
      aria-hidden="true"
    />

    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div v-reveal class="max-w-2xl">
        <n-eyebrow surface="dark">{{ WEEKLY_SPECIALS_INTRO.eyebrow }}</n-eyebrow>
        <n-heading id="specials-title" class="mt-4">{{ WEEKLY_SPECIALS_INTRO.title }}</n-heading>
      </div>

      <div
        class="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
      >
        <article
          v-for="(s, i) in WEEKLY_SPECIALS"
          :key="s.id"
          v-reveal="i * 120"
          class="group relative w-[80%] shrink-0 snap-center sm:w-[55%] md:w-auto"
        >
          <div
            class="relative overflow-hidden rounded-2xl bg-flow-s2 ring-1 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1"
            :class="s.day === today ? 'ring-2 ring-yellow-500' : 'ring-flow-stroke'"
            :style="{ rotate: `${[-1.2, 0.8, -0.6][i] ?? 0}deg` }"
          >
            <img
              :src="s.flyer"
              :alt="s.flyerAlt"
              loading="lazy"
              decoding="async"
              class="aspect-[4/5] w-full object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
            />
            <div class="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-flow-s2 via-flow-s2/80 to-transparent" />

            <div class="absolute top-3 left-3 flex gap-2">
              <span class="rounded-full bg-base-0 px-3 py-1 text-[0.7rem] font-bold tracking-[0.14em] text-base-900 uppercase">
                {{ s.dayLabel }}
              </span>
              <n-tag v-if="s.day === today" tone="amber" dot pulse class="border-yellow-500 bg-yellow-500 text-base-900">
                Tonight
              </n-tag>
            </div>

            <div class="absolute inset-x-0 bottom-0 p-5">
              <div class="flex items-center gap-2 text-accent-150">
                <n-icon :name="s.icon" size="1.25em" />
                <span class="font-hand text-2xl leading-none">{{ s.price }}</span>
              </div>
              <h3 class="mt-2 font-display text-[1.6rem] leading-tight">{{ s.title }}</h3>
              <p v-if="s.description" class="mt-2 text-sm leading-snug text-base-0/70">{{ s.description }}</p>
            </div>
          </div>
        </article>
      </div>

      <!-- private parties -->
      <div
        v-reveal
        class="mt-16 grid grid-cols-1 items-center gap-6 rounded-[1.75rem] border border-flow-stroke bg-flow-secondary/60 p-6 md:grid-cols-[auto_1fr_auto] md:gap-8 md:p-8"
      >
        <span class="grid size-16 place-items-center rounded-2xl bg-accent-500 text-base-0">
          <n-icon name="party" size="2rem" />
        </span>
        <div>
          <h3 class="font-display text-2xl md:text-3xl">{{ PRIVATE_PARTIES.title }}</h3>
          <p class="mt-2 max-w-2xl text-base-0/70">{{ PRIVATE_PARTIES.description }}</p>
        </div>
        <n-button :href="enquiryLink" external color="cream" size="lg">
          <n-icon name="whatsapp" size="1.25em" />
          {{ PRIVATE_PARTIES.cta }}
        </n-button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NButton, NEyebrow, NHeading, NIcon, NTag, NTornEdge } from '@/components/n'
import { useBranchStore } from '@/stores/branch-store'
import { whatsappLink } from '@/utils/links'
import { vReveal } from '@/utils/reveal'
import { zonedNow } from '@/utils/time'
import { PRIVATE_PARTIES, WEEKLY_SPECIALS, WEEKLY_SPECIALS_INTRO } from '../../domain/specials'

const branchStore = useBranchStore()
const today = zonedNow().weekday

const enquiryLink = computed(() =>
  whatsappLink(
    branchStore.branch.whatsappIntl,
    `Hello Ejanla ${branchStore.branch.name}, I'd like to enquire about a private party / corporate catering.`,
  ),
)
</script>
