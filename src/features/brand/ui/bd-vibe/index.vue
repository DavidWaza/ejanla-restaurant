<template>
  <section class="paper relative" aria-labelledby="vibe-title">
    <div class="mx-auto max-w-7xl px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pb-24">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div v-reveal>
          <n-eyebrow>Ejanla Vibe &amp; Events</n-eyebrow>
          <n-heading id="vibe-title" class="mt-4">The Ejanla Vibe</n-heading>
          <n-button
            :href="SOCIAL.instagram"
            external
            color="ink"
            variant="outline"
            size="sm"
            class="mt-6"
          >
            <n-icon name="instagram" />
            {{ SOCIAL.instagramHandle }}
          </n-button>
        </div>

        <dl class="grid grid-cols-1 divide-y divide-base-150 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div
            v-for="(stat, i) in VIBE_STATS"
            :key="stat.label"
            v-reveal="i * 110"
            class="flex flex-row-reverse items-baseline justify-end gap-4 py-5 sm:flex-col-reverse sm:gap-3 sm:px-6 sm:py-0 sm:first:pl-0"
          >
            <dt class="text-sm leading-snug text-base-500">
              <a
                v-if="stat.label.includes('Instagram')"
                :href="SOCIAL.instagram"
                target="_blank"
                rel="noopener noreferrer"
                class="underline decoration-base-150 underline-offset-4 hover:text-accent-600 hover:decoration-accent-500"
              >
                {{ stat.label }}
              </a>
              <template v-else>{{ stat.label }}</template>
            </dt>
            <dd class="shrink-0 font-display text-5xl leading-none whitespace-nowrap text-base-900 lg:text-6xl xl:text-7xl">
              {{ stat.value }}<span class="text-accent-500">{{ stat.suffix }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { NButton, NEyebrow, NHeading, NIcon } from '@/components/n'
import { VIBE_STATS } from '@/features/brand/domain/brand'
import { SOCIAL } from '@/utils/links'
import { vReveal } from '@/utils/reveal'
</script>
