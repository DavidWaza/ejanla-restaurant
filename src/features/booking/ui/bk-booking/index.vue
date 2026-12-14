<template>
  <section id="book" class="paper relative scroll-mt-[var(--header-h)] py-20 md:py-28" aria-labelledby="book-title">
    <n-torn-edge edge="top" class="text-flow-s2" :seed="53" />

    <div class="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div v-reveal>
        <n-eyebrow>{{ BOOKING_COPY.eyebrow }}</n-eyebrow>
        <n-heading id="book-title" class="mt-4">{{ BOOKING_COPY.title }}</n-heading>
        <p class="mt-5 max-w-md text-base-500">{{ BOOKING_COPY.intro }}</p>

        <div class="mt-8 rounded-2xl border border-base-150 bg-base-0 p-5">
          <p class="text-[0.7rem] font-bold tracking-[0.18em] text-base-400 uppercase">Booking for</p>
          <transition mode="out-in" enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
            <div :key="branchStore.branch.id">
              <p class="mt-1 font-display text-2xl">{{ branchStore.branch.name }}</p>
              <p class="mt-3 flex gap-2 text-sm text-base-550">
                <n-icon name="pin" class="mt-0.5 text-accent-500" />{{ branchStore.branch.address }}
              </p>
              <p class="mt-1.5 flex gap-2 text-sm text-base-550">
                <n-icon name="clock" class="mt-0.5 text-accent-500" />{{ branchStore.branch.hoursLabel }}
              </p>
            </div>
          </transition>
        </div>
      </div>

      <form
        v-reveal="120"
        class="relative rounded-[1.75rem] border border-base-150 bg-base-0 p-5 shadow-[0_30px_60px_-40px_rgb(20_35_30/0.45)] sm:p-8"
        novalidate
        @submit.prevent="submit"
      >
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <n-field class="sm:col-span-2">
            <n-label>Branch</n-label>
            <n-segmented
              :model-value="branchStore.branchId"
              :options="branchOptions"
              label="Branch"
              @update:model-value="branchStore.select"
            />
          </n-field>

          <n-field class="sm:col-span-2">
            <n-label>Booking type</n-label>
            <n-segmented v-model="type" :options="typeOptions" label="Booking type" />
          </n-field>

          <n-field class="sm:col-span-2">
            <n-label for="book-name">Your name</n-label>
            <n-input
              id="book-name"
              v-model="name"
              autocomplete="name"
              placeholder="Name for the reservation"
              :aria-invalid="showErrors && !name.trim()"
            />
          </n-field>

          <n-field>
            <n-label for="book-date">Date</n-label>
            <n-date-input id="book-date" v-model="date" :min="todayIso" :aria-invalid="showErrors && !date" />
          </n-field>

          <n-field>
            <n-label for="book-time">Time</n-label>
            <n-select id="book-time" v-model="time" :aria-invalid="showErrors && !time">
              <option value="" disabled>Pick a time</option>
              <option v-for="slot in slots" :key="slot" :value="slot">{{ formatClock(slot) }}</option>
            </n-select>
          </n-field>

          <n-field class="sm:col-span-2">
            <n-label id="guests-label">Guests</n-label>
            <div class="flex items-center gap-3" role="group" aria-labelledby="guests-label">
              <n-quantity
                :value="guests"
                item-name="guest"
                :removable="false"
                @increment="guests = Math.min(60, guests + 1)"
                @decrement="guests = Math.max(1, guests - 1)"
              />
              <span class="text-sm text-base-500">{{ guests === 1 ? 'Just me' : `${guests} people` }}</span>
              <span v-if="guests >= 10" class="ml-auto font-hand text-lg text-accent-600">big table, love it</span>
            </div>
          </n-field>

          <n-field class="sm:col-span-2">
            <n-label for="book-notes" optional>Notes</n-label>
            <n-textarea
              id="book-notes"
              v-model="notes"
              :rows="3"
              placeholder="Birthday sparklers, a proposal, seating preference…"
            />
          </n-field>
        </div>

        <p v-if="showErrors && missing.length" class="mt-5 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
          Please add {{ missing.join(', ') }}.
        </p>

        <n-button type="submit" color="whatsapp" size="lg" block class="mt-6">
          <n-icon name="whatsapp" size="1.3em" />
          {{ BOOKING_COPY.cta }}
        </n-button>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  NButton,
  NEyebrow,
  NField,
  NHeading,
  NIcon,
  NDateInput,
  NInput,
  NLabel,
  NQuantity,
  NSegmented,
  NSelect,
  NTextarea,
  NTornEdge,
} from '@/components/n'
import { BRANCHES, type BranchId } from '@/features/branches/domain/branches'
import { useBranchStore } from '@/stores/branch-store'
import { useUiStore } from '@/stores/ui-store'
import type { IconName } from '@/utils/icons'
import { whatsappLink } from '@/utils/links'
import { vReveal } from '@/utils/reveal'
import { formatClock, zonedNow } from '@/utils/time'
import {
  BOOKING_COPY,
  BOOKING_TYPES,
  bookingMessage,
  bookingMissing,
  bookingSlots,
  type BookingRequest,
  type BookingType,
} from '../../domain/booking'

const branchStore = useBranchStore()
const ui = useUiStore()

const branchOptions = BRANCHES.map((b) => ({ value: b.id as BranchId, label: b.shortName }))
const TYPE_ICONS: Record<BookingType, IconName> = { table: 'dine', vip: 'vip', private: 'guests' }
const typeOptions = BOOKING_TYPES.map((t) => ({ ...t, icon: TYPE_ICONS[t.value] }))

const todayIso = zonedNow().isoDate
const type = ref<BookingType>('table')
const name = ref('')
const date = ref('')
const time = ref('')
const guests = ref(2)
const notes = ref('')
const showErrors = ref(false)

const slots = computed(() => bookingSlots(branchStore.branch))
watch(slots, (list) => {
  if (time.value && !list.includes(time.value)) time.value = ''
})

const request = computed<BookingRequest>(() => ({
  branch: branchStore.branch,
  type: type.value,
  name: name.value,
  date: date.value,
  time: time.value,
  guests: guests.value,
  notes: notes.value,
}))

const missing = computed(() => bookingMissing(request.value))

// prefill from "Plan your celebration" / hero CTA
watch(
  () => ui.bookingRequest,
  () => {
    const p = ui.bookingPrefill
    if (p.date) date.value = p.date
    if (p.type) type.value = p.type
  },
)

function submit() {
  showErrors.value = true
  if (missing.value.length) return
  showErrors.value = false
  window.open(whatsappLink(branchStore.branch.whatsappIntl, bookingMessage(request.value)), '_blank', 'noopener')
}
</script>
