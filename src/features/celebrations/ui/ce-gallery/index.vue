<template>
  <section id="gallery" class="paper relative py-20 md:py-28" aria-labelledby="gallery-title">
    <n-torn-edge edge="top" class="text-flow-primary" :seed="31" />

    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div v-reveal class="max-w-3xl">
        <n-eyebrow>{{ CELEBRATIONS_COPY.eyebrow }}</n-eyebrow>
        <n-heading id="gallery-title" class="mt-4">{{ CELEBRATIONS_COPY.title }}</n-heading>
        <p class="mt-4 max-w-2xl text-base-500">{{ CELEBRATIONS_COPY.intro }}</p>
      </div>

      <div class="mt-8 flex flex-col gap-3">
        <div class="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="toolbar" aria-label="Filter moments">
          <n-chip v-for="f in MOMENT_FILTERS" :key="f.id" size="sm" :active="kind === f.id" @click="kind = f.id">
            {{ f.label }}
          </n-chip>
        </div>
        <div class="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="toolbar" aria-label="Filter by branch">
          <n-chip size="sm" :active="branch === 'all'" @click="branch = 'all'">All branches</n-chip>
          <n-chip v-for="b in BRANCHES" :key="b.id" size="sm" :active="branch === b.id" @click="branch = b.id">
            {{ b.name }}
          </n-chip>
        </div>
      </div>

      <transition-group
        v-if="visible.length"
        tag="div"
        class="mt-8 grid grid-flow-row-dense auto-rows-[15rem] grid-cols-2 gap-3 md:auto-rows-[17rem] md:grid-cols-4 md:gap-4"
        move-class="transition-transform duration-500"
        enter-active-class="transition-all duration-500"
        enter-from-class="opacity-0 scale-95"
        leave-active-class="hidden"
      >
        <figure
          v-for="(m, i) in visible"
          :key="m.id"
          class="group relative overflow-hidden rounded-2xl bg-base-100"
          :class="layoutFor(i)"
        >
          <img
            :src="m.image"
            :alt="m.title"
            loading="lazy"
            decoding="async"
            class="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105"
          />
          <figcaption
            class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-base-950/85 via-base-950/40 to-transparent p-4 pt-12 text-base-0"
          >
            <p class="font-display text-lg leading-tight first-letter:uppercase md:text-xl">{{ m.title }}</p>
            <p class="mt-1 text-[0.68rem] font-bold tracking-[0.16em] text-base-0/70 uppercase">
              {{ getBranch(m.branch).name }} · {{ MOMENT_KIND_LABEL[m.kind] }}
            </p>
          </figcaption>
        </figure>
      </transition-group>

      <div v-else class="mt-8 rounded-2xl border border-dashed border-base-150 px-6 py-14 text-center">
        <n-icon name="celebrate" size="2.5rem" class="mx-auto text-base-400" />
        <p class="mt-3 font-display text-2xl">No photos in this set yet.</p>
        <p class="mt-1 text-sm text-base-500">Be the first. Book your night and we'll set it up.</p>
        <n-button color="ink" variant="outline" size="sm" class="mt-5" @click="resetFilters">Show all moments</n-button>
      </div>

      <!-- plan a celebration -->
      <form
        v-reveal
        class="relative mt-14 grid grid-cols-1 gap-6 overflow-hidden rounded-[1.75rem] bg-accent-500 p-6 text-base-0 md:grid-cols-[1.1fr_1fr] md:items-end md:p-10"
        @submit.prevent="plan"
      >
        <svg
          class="pointer-events-none absolute -right-10 -bottom-16 size-64 text-accent-600 opacity-60"
          viewBox="0 0 14 16"
          aria-hidden="true"
        >
          <path
            d="M7 15c3.3 0 5.5-2.2 5.5-5.2 0-2.6-1.6-4-2.6-5.4-.3 1.4-1 2.2-1.9 2.6C8.4 4.5 7.6 2.2 5 1c.4 2.6-.8 4.2-2 5.6C2 7.8 1.5 8.8 1.5 10 1.5 13 3.7 15 7 15Z"
            fill="currentColor"
          />
        </svg>
        <div class="relative">
          <h3 class="font-display text-3xl md:text-4xl">{{ CELEBRATIONS_COPY.planTitle }}</h3>
          <p class="mt-3 max-w-md text-base-0/85">{{ CELEBRATIONS_COPY.planBody }}</p>
        </div>
        <div class="relative grid grid-cols-1 gap-3 sm:grid-cols-2">
          <n-field>
            <n-label for="plan-branch" class="text-base-0/80">Branch</n-label>
            <n-select id="plan-branch" :model-value="planBranch" @update:model-value="onPlanBranch">
              <option v-for="b in BRANCHES" :key="b.id" :value="b.id">{{ b.name }}</option>
            </n-select>
          </n-field>
          <n-field>
            <n-label for="plan-date" class="text-base-0/80">Date</n-label>
            <n-date-input id="plan-date" v-model="planDate" :min="todayIso" />
          </n-field>
          <n-button type="submit" color="ink" size="lg" block class="sm:col-span-2">
            <n-icon name="celebrate" />
            {{ CELEBRATIONS_COPY.planCta }}
          </n-button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { NButton, NChip, NDateInput, NEyebrow, NField, NHeading, NIcon, NLabel, NSelect, NTornEdge } from '@/components/n'
import { BRANCHES, getBranch, isBranchId, type BranchId } from '@/features/branches/domain/branches'
import { useBranchStore } from '@/stores/branch-store'
import { useUiStore } from '@/stores/ui-store'
import { vReveal } from '@/utils/reveal'
import { zonedNow } from '@/utils/time'
import {
  CELEBRATIONS_COPY,
  MOMENT_FILTERS,
  MOMENT_KIND_LABEL,
  MOMENTS,
  type MomentKind,
} from '../../domain/moments'

const branchStore = useBranchStore()
const ui = useUiStore()

const kind = ref<MomentKind | 'all'>('all')
const branch = ref<BranchId | 'all'>('all')

const visible = computed(() =>
  MOMENTS.filter((m) => (kind.value === 'all' || m.kind === kind.value) && (branch.value === 'all' || m.branch === branch.value)),
)

/** An editorial collage: the first photo is tall, the third is wide. */
function layoutFor(i: number): string {
  if (visible.value.length < 3) return 'col-span-2 md:col-span-2 row-span-2'
  if (i === 0) return 'row-span-2 md:col-span-2'
  if (i === 2) return 'col-span-2 md:col-span-1 md:row-span-2'
  return ''
}

function resetFilters() {
  kind.value = 'all'
  branch.value = 'all'
}

const todayIso = zonedNow().isoDate
const planBranch = ref<BranchId>(branchStore.branchId)
const planDate = ref('')

function onPlanBranch(value: string | number | undefined) {
  if (isBranchId(value)) planBranch.value = value
}

function plan() {
  branchStore.select(planBranch.value)
  ui.requestBooking({ date: planDate.value || undefined })
}
</script>
