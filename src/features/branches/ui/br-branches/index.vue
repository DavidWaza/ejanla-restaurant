<template>
  <section id="branches" class="relative bg-base-100 py-20 md:py-28" aria-labelledby="branches-title">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div v-reveal class="flex flex-wrap items-end justify-between gap-6">
        <div>
          <n-eyebrow>Our Branches</n-eyebrow>
          <n-heading id="branches-title" class="mt-4">Find your nearest Ejanla.</n-heading>
        </div>
        <p class="flex items-center gap-2 text-sm text-base-500">
          <n-icon name="clock" />
          All branches: Daily, 9:00 AM – 11:00 PM
        </p>
      </div>

      <div
        class="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0"
      >
        <article
          v-for="(b, i) in BRANCHES"
          :key="b.id"
          v-reveal="i * 120"
          class="relative flex w-[86%] shrink-0 snap-center flex-col overflow-hidden rounded-[1.5rem] border bg-base-0 transition-[border-color,box-shadow] duration-300 sm:w-[60%] lg:w-auto"
          :class="
            branchStore.branchId === b.id
              ? 'border-accent-500 shadow-[0_24px_50px_-30px_var(--accent-500)]'
              : 'border-base-150'
          "
        >
          <div class="relative aspect-[16/11] overflow-hidden bg-base-150">
            <img :src="b.image" :alt="`Ejanla ${b.name}`" loading="lazy" decoding="async" class="size-full object-cover" />
            <div class="absolute inset-x-0 top-0 flex items-start justify-between p-3">
              <span class="rounded-full bg-base-950/70 px-3 py-1 text-[0.68rem] font-bold tracking-[0.18em] text-base-0 uppercase backdrop-blur">
                {{ b.city }}
              </span>
              <n-tag
                :tone="OPENING_STATUS[status(b)].tone"
                :pulse="OPENING_STATUS[status(b)].pulse"
                dot
                class="shadow-sm"
              >
                {{ OPENING_STATUS[status(b)].label }}
              </n-tag>
            </div>
          </div>

          <div class="flex flex-1 flex-col p-5 md:p-6">
            <div class="flex items-center justify-between gap-3">
              <h3 class="font-display text-[1.75rem] leading-none">{{ b.name }}</h3>
              <span
                v-if="branchStore.branchId === b.id"
                class="font-hand text-lg leading-none text-accent-600"
              >
                your branch
              </span>
            </div>
            <p class="mt-3 flex gap-2 text-sm leading-snug text-base-550">
              <n-icon name="pin" class="mt-0.5 text-accent-500" />
              {{ b.address }}
            </p>
            <p class="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              <a :href="telLink(b.phoneIntl)" class="font-semibold hover:text-accent-600">{{ b.phone }}</a>
              <span class="text-base-400">·</span>
              <a
                :href="whatsappLink(b.whatsappIntl)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 font-semibold text-green-600 hover:text-green-500"
              >
                <n-icon name="whatsapp" /> WhatsApp {{ b.whatsapp }}
              </a>
            </p>

            <ul class="mt-5 flex flex-wrap gap-1.5">
              <li
                v-for="f in b.features"
                :key="f"
                class="rounded-full border border-base-150 bg-base-50 px-2.5 py-1 text-xs text-base-600"
              >
                {{ f }}
              </li>
            </ul>

            <div class="mt-auto grid grid-cols-3 gap-2 pt-6">
              <n-button :href="telLink(b.phoneIntl)" color="ink" variant="outline" size="sm" :aria-label="`Call ${b.name}`">
                <n-icon name="call" /> Call
              </n-button>
              <n-button size="sm" @click="orderFrom(b.id)">
                <n-icon name="bag" /> Order
              </n-button>
              <n-button
                :href="mapsLink(`Ejanla ${b.address}`)"
                external
                color="ink"
                variant="outline"
                size="sm"
                :aria-label="`Directions to ${b.name}`"
              >
                <n-icon name="directions" /> Map
              </n-button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { NButton, NEyebrow, NHeading, NIcon, NTag } from '@/components/n'
import { useBranchStore } from '@/stores/branch-store'
import { mapsLink, telLink, whatsappLink } from '@/utils/links'
import { vReveal } from '@/utils/reveal'
import { BRANCHES, type Branch, type BranchId } from '../../domain/branches'
import { OPENING_STATUS, resolveOpeningStatus } from '../../domain/opening-status'

const branchStore = useBranchStore()

// "Open now" should not go stale while someone keeps the tab open
const now = ref(new Date())
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => (timer = setInterval(() => (now.value = new Date()), 60_000)))
onBeforeUnmount(() => clearInterval(timer))

const status = (b: Branch) => resolveOpeningStatus(b, now.value)

function orderFrom(id: BranchId) {
  branchStore.select(id)
  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
}
</script>
