<template>
  <section
    id="shortlets"
    class="grain relative overflow-hidden bg-flow-s2 py-20 text-base-0 md:py-28"
    aria-labelledby="shortlets-title"
  >
    <n-torn-edge edge="top" class="text-base-100" :seed="41" />

    <div class="mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
      <!-- photo stack -->
      <div v-reveal class="relative order-2 lg:order-1">
        <div class="grid grid-cols-6 grid-rows-6 gap-3 aspect-[5/4]">
          <img
            v-for="(p, i) in SHORTLETS.photos"
            :key="p.src"
            :src="p.src"
            :alt="p.alt"
            loading="lazy"
            decoding="async"
            class="size-full rounded-2xl object-cover ring-1 ring-flow-stroke"
            :class="tiles[i]"
          />
        </div>
        <div
          class="absolute -bottom-5 left-4 flex items-center gap-2.5 rounded-full bg-base-50 py-2 pr-4 pl-2 text-base-900 shadow-xl sm:left-8"
        >
          <span class="grid size-8 place-items-center rounded-full bg-accent-500 text-base-0">
            <n-icon name="pin" />
          </span>
          <span class="text-sm font-semibold">{{ SHORTLETS.location }}</span>
        </div>
      </div>

      <!-- copy -->
      <div v-reveal="120" class="order-1 lg:order-2">
        <n-eyebrow surface="dark">{{ SHORTLETS.eyebrow }}</n-eyebrow>
        <n-heading id="shortlets-title" class="mt-4"
          >Dine in
          <n-inline-photo :src="SHORTLETS.headlinePhotos.dine" :tilt="-3" surface="dark" after=".">style</n-inline-photo>
          Stay in
          <n-inline-photo :src="SHORTLETS.headlinePhotos.stay" position="50% 45%" :tilt="3" surface="dark" after="."
            >luxury</n-inline-photo
          ></n-heading
        >
        <p class="mt-5 max-w-xl text-base-0/75 md:text-lg">{{ SHORTLETS.body }}</p>

        <ul class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <li
            v-for="(perk, i) in SHORTLETS.perks"
            :key="perk"
            class="flex gap-3 rounded-xl border border-flow-stroke bg-flow-primary/50 p-3.5 text-sm leading-snug text-base-0/85"
          >
            <n-icon :name="perkIcons[i] ?? 'check'" class="mt-0.5 text-accent-150" size="1.2em" />
            {{ perk }}
          </li>
        </ul>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <n-button :href="availabilityLink" external size="lg">
            <n-icon name="whatsapp" size="1.25em" />
            {{ SHORTLETS.cta }}
          </n-button>
          <n-button :href="telLink(abuja.phoneIntl)" color="cream" variant="outline" size="lg">
            <n-icon name="call" />
            Call {{ abuja.phone }}
          </n-button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { NButton, NEyebrow, NHeading, NIcon, NInlinePhoto, NTornEdge } from '@/components/n'
import { getBranch } from '@/features/branches/domain/branches'
import type { IconName } from '@/utils/icons'
import { telLink, whatsappLink } from '@/utils/links'
import { vReveal } from '@/utils/reveal'
import { SHORTLETS } from '../../domain/shortlets'

const abuja = getBranch('abuja')
const availabilityLink = whatsappLink(abuja.whatsappIntl, SHORTLETS.whatsappMessage)
const perkIcons: IconName[] = ['dine', 'pin', 'whatsapp', 'stay']

/** A 6×6 mosaic: one hero photo and three supporting tiles. */
const tiles = [
  'col-span-4 row-span-6',
  'col-span-2 row-span-2',
  'col-span-2 row-span-2',
  'col-span-2 row-span-2',
]
</script>
