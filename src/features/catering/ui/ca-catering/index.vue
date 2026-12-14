<template>
  <section
    id="catering"
    class="relative overflow-hidden bg-base-100 pt-24 pb-20 md:pt-32 md:pb-28"
    aria-labelledby="catering-title"
  >
    <n-torn-edge edge="top" class="text-flow-primary" :seed="41" />
    <!-- warm glow behind the collage -->
    <div
      class="pointer-events-none absolute bottom-0 -left-40 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(240_104_29/0.14),transparent_62%)]"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
      <!-- headline with the fish, the platters and the vibes set inline -->
      <header v-reveal class="max-w-5xl">
        <n-eyebrow>{{ CATERING_COPY.eyebrow }}</n-eyebrow>
        <n-heading id="catering-title" class="mt-5 text-[clamp(2.3rem,6vw,4.9rem)] leading-[1.08] text-base-950">
          <template v-for="(part, i) in CATERING_HEADLINE" :key="part.word"
            >{{ part.lead }}<n-inline-photo :src="part.image" :after="part.after" :tilt="[-4, 3, -2][i]">{{
              part.word
            }}</n-inline-photo></template
          >
        </n-heading>
        <p class="mt-5 max-w-xl text-lg text-base-550 md:text-xl">{{ CATERING_COPY.intro }}</p>
      </header>

      <div class="mt-12 grid grid-cols-1 items-center gap-12 md:mt-16 lg:grid-cols-12 lg:gap-14">
        <!-- collage: real Ejanla tables and platters -->
        <div
          v-reveal="100"
          class="group/collage relative mx-auto aspect-[1/1.08] w-full max-w-[34rem] min-w-0 lg:col-span-6"
        >
          <figure
            class="absolute top-[3%] left-0 w-[50%] rotate-[-6deg] rounded-[1.1rem] bg-base-0 p-[2%] shadow-[0_18px_40px_-18px_rgb(20_35_30/0.45)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/collage:-translate-x-2 group-hover/collage:rotate-[-8deg]"
          >
            <img
              :src="CATERING_PHOTOS.table.src"
              :alt="CATERING_PHOTOS.table.alt"
              loading="lazy"
              decoding="async"
              class="aspect-[3/4] w-full rounded-[0.8rem] object-cover"
            />
          </figure>

          <figure
            class="absolute top-[9%] right-[2%] z-10 w-[60%] rotate-[3deg] rounded-[1.25rem] bg-base-0 p-[2%] pb-[9%] shadow-[0_28px_60px_-24px_rgb(20_35_30/0.55)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/collage:translate-x-1 group-hover/collage:rotate-[4deg]"
          >
            <img
              :src="CATERING_PHOTOS.feast.src"
              :alt="CATERING_PHOTOS.feast.alt"
              loading="lazy"
              decoding="async"
              class="aspect-[4/5] w-full rounded-[0.9rem] object-cover"
            />
            <figcaption
              class="absolute right-[6%] bottom-[1.5%] font-hand text-[clamp(1rem,3.4vw,1.45rem)] text-base-600"
            >
              group feasts
            </figcaption>
          </figure>

          <!-- the platter, served as a plate -->
          <div
            class="absolute bottom-[1%] left-[6%] z-20 aspect-square w-[44%] overflow-hidden rounded-full bg-base-950 shadow-[0_30px_60px_-20px_rgb(20_35_30/0.6)] ring-[clamp(6px,1.6vw,12px)] ring-base-100 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/collage:-translate-y-2 group-hover/collage:rotate-[-4deg]"
          >
            <img
              :src="CATERING_PHOTOS.platter.src"
              :alt="CATERING_PHOTOS.platter.alt"
              loading="lazy"
              decoding="async"
              class="size-full scale-[1.18] object-cover object-[50%_62%]"
            />
          </div>

          <!-- hand note pointing back at the platter -->
          <div
            class="absolute right-0 bottom-[7%] z-20 flex w-[48%] items-center gap-[4%] text-accent-600"
            aria-hidden="true"
          >
            <svg class="h-auto w-[26%] shrink-0" viewBox="0 0 60 34" fill="none">
              <path
                d="M57 22C44 30 24 30 6 14M6 14l3 12M6 14l12-1"
                stroke="currentColor"
                stroke-width="2.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <p class="-rotate-3 font-hand text-[clamp(1.15rem,4vw,1.75rem)] leading-[0.95]">owambe-size orders</p>
          </div>
        </div>
        <!-- enquiry ticket, torn off the pad -->
        <div v-reveal="180" class="min-w-0 lg:col-span-6">
          <div class="grain relative overflow-hidden rounded-b-[1.75rem] bg-flow-primary px-6 pt-14 pb-7 text-base-0 md:px-9 md:pt-16 md:pb-9">
            <n-torn-edge edge="top" class="text-base-100" :seed="57" />

            <p class="font-display text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.25]">
              I'm planning
              <label :class="blankClass">
                <span class="sr-only">Occasion</span>
                <span aria-hidden="true">{{ occasionPhrase }}</span>
                <n-icon name="caret-down" class="ml-[0.15em] inline size-[0.5em] align-middle" />
                <select v-model="occasion" :class="selectClass">
                  <option :value="null" class="text-base-900">an occasion</option>
                  <option v-for="o in OCCASIONS" :key="o.id" :value="o.id" class="text-base-900">{{ o.phrase }}</option>
                </select>
              </label>
              at Ejanla
              <label :class="blankClass">
                <span class="sr-only">Branch</span>
                <span aria-hidden="true">{{ branchStore.branch.shortName }}</span>
                <n-icon name="caret-down" class="ml-[0.15em] inline size-[0.5em] align-middle" />
                <select v-model="branchId" :class="selectClass">
                  <option v-for="b in BRANCHES" :key="b.id" :value="b.id" class="text-base-900">{{ b.shortName }}</option>
                </select></label
              >.
            </p>

            <!-- perforation -->
            <div class="relative my-8 border-t-2 border-dashed border-base-0/20" aria-hidden="true">
              <span class="absolute top-1/2 -left-[calc(1.5rem+0.9rem)] size-7 -translate-y-1/2 rounded-full bg-base-100 md:-left-[calc(2.25rem+0.9rem)]" />
              <span class="absolute top-1/2 -right-[calc(1.5rem+0.9rem)] size-7 -translate-y-1/2 rounded-full bg-base-100 md:-right-[calc(2.25rem+0.9rem)]" />
            </div>

            <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
              <dl class="grid gap-1.5 text-sm text-base-0/70">
                <div class="flex items-center gap-2">
                  <dt class="sr-only">WhatsApp</dt>
                  <n-icon name="whatsapp" class="text-accent-150" />
                  <dd>{{ branchStore.branch.whatsapp }}</dd>
                </div>
                <div class="flex items-center gap-2">
                  <dt class="sr-only">Hours</dt>
                  <n-icon name="clock" class="text-accent-150" />
                  <dd class="whitespace-nowrap">{{ branchStore.branch.hoursLabel }}</dd>
                </div>
              </dl>
              <n-button :href="enquiryLink" external color="cream" size="lg" class="w-full sm:w-auto">
                <n-icon name="whatsapp" size="1.25em" />
                {{ CATERING_COPY.cta }}
              </n-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { NButton, NEyebrow, NHeading, NIcon, NInlinePhoto, NTornEdge } from '@/components/n'
import { BRANCHES, type BranchId } from '@/features/branches/domain/branches'
import { useBranchStore } from '@/stores/branch-store'
import { whatsappLink } from '@/utils/links'
import { vReveal } from '@/utils/reveal'
import {
  CATERING_COPY,
  CATERING_HEADLINE,
  CATERING_PHOTOS,
  cateringMessage,
  OCCASIONS,
  type OccasionId,
} from '../../domain/catering'

const branchStore = useBranchStore()
const occasion = ref<OccasionId | null>(null)
const branchId = computed<BranchId>({
  get: () => branchStore.branchId,
  set: (id) => branchStore.select(id),
})

/**
 * The fill-in-the-blanks: the visible text sizes the blank to what's chosen,
 * and a transparent native select over it does the picking (native pickers on phones).
 */
const blankClass =
  'relative text-accent-150 underline decoration-accent-500 decoration-dashed decoration-2 underline-offset-[0.22em] transition-colors hover:decoration-accent-150 focus-within:decoration-solid focus-within:decoration-accent-150'
const selectClass = 'absolute inset-0 size-full cursor-pointer appearance-none opacity-0'

const occasionPhrase = computed(() => OCCASIONS.find((o) => o.id === occasion.value)?.phrase ?? 'an occasion')

const enquiryLink = computed(() =>
  whatsappLink(branchStore.branch.whatsappIntl, cateringMessage(branchStore.branch, occasion.value)),
)
</script>
