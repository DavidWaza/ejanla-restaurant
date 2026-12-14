<template>
  <n-sheet v-model:open="ui.bagOpen" label="Your bag">
    <n-sheet-header>
      <n-button
        v-if="step === 'details' || step === 'review'"
        variant="ghost"
        color="ink"
        size="icon-sm"
        aria-label="Back"
        @click="back"
      >
        <n-icon name="arrow-left" weight="bold" />
      </n-button>
      <div class="min-w-0 flex-1">
        <h2 class="font-display text-2xl leading-none">{{ title }}</h2>
        <ct-bag-stepper v-if="step !== 'sent' && cart.count > 0" :step="step" class="mt-3" />
      </div>
      <n-button variant="ghost" color="ink" size="icon-sm" aria-label="Close bag" @click="ui.bagOpen = false">
        <n-icon name="close" weight="bold" />
      </n-button>
    </n-sheet-header>

    <!-- ── 1 · BAG ───────────────────────────────────────────── -->
    <template v-if="step === 'bag'">
      <n-sheet-body>
        <div v-if="!cart.count" class="flex flex-col items-center py-12 text-center">
          <div class="grid size-20 place-items-center rounded-full bg-accent-50 text-accent-500">
            <n-icon name="bag" size="2.2rem" />
          </div>
          <p class="mt-5 font-display text-2xl">Your bag is empty</p>
          <p class="mt-2 max-w-60 text-sm text-base-500">Add a grilled fish or a platter from the menu to get started.</p>
          <n-button class="mt-6" @click="goToMenu">
            Browse the menu
            <n-icon name="arrow-right" weight="bold" />
          </n-button>
        </div>

        <template v-else>
          <div class="mb-4 flex items-center gap-3 rounded-xl bg-base-100/70 px-3 py-2.5">
            <n-icon name="branch" class="text-accent-600" />
            <span class="text-sm text-base-500">From</span>
            <n-select
              :model-value="branchStore.branchId"
              size="sm"
              tone="subtle"
              class="h-8 bg-transparent px-0 font-semibold"
              aria-label="Branch to order from"
              @update:model-value="onBranch"
            >
              <option v-for="b in BRANCHES" :key="b.id" :value="b.id">{{ b.name }}</option>
            </n-select>
          </div>

          <transition-group tag="ul" class="relative divide-y divide-base-150" move-class="transition-transform duration-300" leave-active-class="absolute inset-x-0 transition-opacity duration-200" leave-to-class="opacity-0">
            <li v-for="line in cart.resolved" :key="line.item.id" class="flex gap-3 bg-base-50 py-4">
              <img
                :src="line.item.image"
                :alt="''"
                loading="lazy"
                class="size-[4.5rem] shrink-0 rounded-xl bg-base-100 object-cover"
              />
              <div class="flex min-w-0 flex-1 flex-col">
                <p class="leading-tight font-semibold">{{ displayName(line.item.name) }}</p>
                <p class="mt-0.5 text-sm text-base-500">
                  {{ formatPriceRange(line.item.price, line.item.priceMax) }}
                </p>
                <p v-if="line.item.tags.includes('sundays')" class="mt-1 text-xs font-semibold text-yellow-600">
                  Sundays only
                </p>
                <div class="mt-auto flex items-center justify-between pt-2">
                  <n-quantity
                    :value="line.qty"
                    :item-name="displayName(line.item.name)"
                    size="sm"
                    @increment="cart.add(line.item.id)"
                    @decrement="cart.decrement(line.item.id)"
                  />
                  <p class="font-bold tabular-nums">
                    <span v-if="line.item.priceMax" class="text-xs font-normal text-base-500">from </span>
                    {{ formatNaira(line.lineTotal) }}
                  </p>
                </div>
              </div>
            </li>
          </transition-group>
        </template>
      </n-sheet-body>

      <n-sheet-footer v-if="cart.count">
        <totals :subtotal="cart.subtotal" :estimate="cart.isEstimate" />
        <n-button block size="lg" class="mt-4" @click="step = 'details'">
          Continue · {{ pluralise(cart.count, 'item') }}
          <n-icon name="arrow-right" weight="bold" />
        </n-button>
      </n-sheet-footer>
    </template>

    <!-- ── 2 · DETAILS ───────────────────────────────────────── -->
    <template v-else-if="step === 'details'">
      <n-sheet-body>
        <form id="details-form" class="flex flex-col gap-5" novalidate @submit.prevent="toReview">
          <n-field>
            <n-label for="order-name">Your name</n-label>
            <n-input
              id="order-name"
              v-model="details.name"
              autocomplete="name"
              placeholder="Who's the order for?"
              :aria-invalid="showErrors && !details.name.trim()"
            />
          </n-field>

          <n-field>
            <n-label>How are you getting it?</n-label>
            <n-segmented v-model="details.fulfilment" :options="FULFILMENT_OPTIONS" label="Fulfilment" />
          </n-field>

          <transition
            enter-active-class="transition-all duration-300"
            enter-from-class="opacity-0 -translate-y-2"
            leave-active-class="transition-all duration-150"
            leave-to-class="opacity-0"
          >
            <n-field v-if="details.fulfilment === 'delivery'">
              <n-label for="order-address">Delivery address</n-label>
              <n-textarea
                id="order-address"
                v-model="details.address"
                :rows="2"
                autocomplete="street-address"
                placeholder="Street, area, landmark"
                :aria-invalid="showErrors && !details.address.trim()"
              />
              <p class="text-xs text-base-500">The branch confirms delivery and any fee on WhatsApp.</p>
            </n-field>
          </transition>

          <n-field>
            <n-label for="order-notes" optional>Notes</n-label>
            <n-textarea
              id="order-notes"
              v-model="details.notes"
              :rows="3"
              placeholder="Pepper level, allergies, time you'd like it"
            />
          </n-field>

          <p v-if="showErrors && missing.length" class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
            Please add {{ missing.join(' and ') }}.
          </p>
        </form>
      </n-sheet-body>
      <n-sheet-footer>
        <n-button block size="lg" type="submit" form="details-form">
          Review order
          <n-icon name="arrow-right" weight="bold" />
        </n-button>
      </n-sheet-footer>
    </template>

    <!-- ── 3 · REVIEW ────────────────────────────────────────── -->
    <template v-else-if="step === 'review'">
      <n-sheet-body class="bg-base-100">
        <!-- a till receipt with a torn bottom -->
        <div class="relative rounded-t-xl bg-base-0 px-5 pt-5 pb-10 shadow-[0_10px_30px_-18px_rgb(20_35_30/0.5)]">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="font-display text-xl leading-none">Ejanla <span class="text-accent-500">Foods</span></p>
              <p class="mt-1.5 text-xs text-base-500">{{ branchStore.branch.name }}</p>
            </div>
            <p class="rounded-md bg-base-100 px-2 py-1 font-mono text-xs font-semibold">{{ reference }}</p>
          </div>

          <div class="my-4 border-t border-dashed border-base-150" />
          <ul class="space-y-2 text-sm">
            <li v-for="line in cart.resolved" :key="line.item.id" class="flex gap-3">
              <span class="w-6 shrink-0 font-semibold tabular-nums">{{ line.qty }}×</span>
              <span class="flex-1">{{ displayName(line.item.name) }}</span>
              <span class="font-semibold tabular-nums">
                <span v-if="line.item.priceMax" class="text-xs font-normal text-base-500">from </span>
                {{ formatNaira(line.lineTotal) }}
              </span>
            </li>
          </ul>
          <div class="my-4 border-t border-dashed border-base-150" />
          <totals
            :subtotal="cart.subtotal"
            :estimate="cart.isEstimate"
            :show-delivery="details.fulfilment === 'delivery'"
          />
          <div class="my-4 border-t border-dashed border-base-150" />

          <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
            <dt class="text-base-500">Name</dt>
            <dd class="font-semibold">{{ details.name }}</dd>
            <dt class="text-base-500">Getting it</dt>
            <dd class="font-semibold">
              {{ FULFILMENT_OPTIONS.find((f) => f.value === details.fulfilment)?.label }}
              <span v-if="details.fulfilment === 'delivery'" class="block font-normal text-base-550">
                {{ details.address }}
              </span>
            </dd>
            <template v-if="details.notes.trim()">
              <dt class="text-base-500">Notes</dt>
              <dd>{{ details.notes }}</dd>
            </template>
          </dl>
          <n-torn-edge class="text-base-100" :seed="4" />
        </div>

        <p class="mt-5 flex gap-2 text-sm text-base-550">
          <n-icon name="whatsapp" class="mt-0.5 text-green-500" />
          This opens WhatsApp with your order ready to send to {{ branchStore.branch.name }}. Prices may vary slightly
          by branch; the team confirms your total there.
        </p>
      </n-sheet-body>

      <n-sheet-footer>
        <n-button block size="lg" color="whatsapp" :href="waLink" external @click="onSent">
          <n-icon name="whatsapp" size="1.3em" />
          Send order on WhatsApp
        </n-button>
        <div class="mt-3 flex items-center justify-center gap-4 text-sm text-base-500">
          <span>or order on</span>
          <a :href="SOCIAL.glovo" target="_blank" rel="noopener noreferrer" class="font-semibold text-base-900 underline-offset-4 hover:underline">Glovo</a>
          <a :href="SOCIAL.chowdeck" target="_blank" rel="noopener noreferrer" class="font-semibold text-base-900 underline-offset-4 hover:underline">Chowdeck</a>
        </div>
      </n-sheet-footer>
    </template>

    <!-- ── 4 · SENT ──────────────────────────────────────────── -->
    <template v-else>
      <n-sheet-body class="flex flex-col items-center text-center">
        <div class="relative mt-6 grid size-24 place-items-center">
          <span class="absolute inset-0 rounded-full bg-green-100 motion-safe:animate-ping [animation-iteration-count:2]" />
          <span class="relative grid size-24 place-items-center rounded-full bg-green-500 text-base-0">
            <svg viewBox="0 0 48 48" class="size-12" fill="none" aria-hidden="true">
              <path
                d="M12 25l8 8 16-17"
                stroke="currentColor"
                stroke-width="4.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-dasharray="48"
                stroke-dashoffset="48"
                class="animate-[draw_.6s_.2s_ease-out_forwards]"
              />
            </svg>
          </span>
        </div>
        <h3 class="mt-6 font-display text-3xl">Order on its way to the grill</h3>
        <p class="mt-2 max-w-72 text-sm text-base-500">
          Hit send in WhatsApp and {{ sentBranch }} will confirm. Quote
          <strong class="font-mono text-base-900">{{ reference }}</strong> if you call.
        </p>

        <ol class="mt-8 w-full max-w-sm space-y-0 text-left">
          <li v-for="(s, i) in nextSteps" :key="s.title" class="relative flex gap-4 pb-6 last:pb-0">
            <span
              v-if="i < nextSteps.length - 1"
              class="absolute top-9 left-[1.05rem] h-[calc(100%-2.25rem)] w-px bg-base-150"
              aria-hidden="true"
            />
            <span
              class="grid size-9 shrink-0 place-items-center rounded-full"
              :class="i === 0 ? 'bg-accent-500 text-base-0' : 'bg-base-100 text-base-500'"
            >
              <n-icon :name="s.icon" />
            </span>
            <div class="pt-1">
              <p class="font-semibold">{{ s.title }}</p>
              <p class="text-sm text-base-500">{{ s.body }}</p>
            </div>
          </li>
        </ol>
      </n-sheet-body>
      <n-sheet-footer class="flex flex-col gap-2">
        <n-button block size="lg" color="ink" @click="startOver">Start a new order</n-button>
        <n-button block variant="ghost" color="ink" :href="waLink" external>
          WhatsApp didn't open? Try again
        </n-button>
      </n-sheet-footer>
    </template>
  </n-sheet>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  NButton,
  NField,
  NIcon,
  NInput,
  NLabel,
  NQuantity,
  NSegmented,
  NSelect,
  NSheet,
  NSheetBody,
  NSheetFooter,
  NSheetHeader,
  NTextarea,
  NTornEdge,
} from '@/components/n'
import { BRANCHES, isBranchId } from '@/features/branches/domain/branches'
import { persistedRef } from '@/stores/persist'
import { useBranchStore } from '@/stores/branch-store'
import { useCartStore } from '@/stores/cart-store'
import { useUiStore } from '@/stores/ui-store'
import { displayName, formatNaira, formatPriceRange, pluralise } from '@/utils/format'
import type { IconName } from '@/utils/icons'
import { SOCIAL, whatsappLink } from '@/utils/links'
import {
  detailsMissing,
  FULFILMENT_OPTIONS,
  orderMessage,
  orderReference,
  type CheckoutStep,
  type OrderDetails,
} from '../../domain/order'
import CtBagStepper from './stepper.vue'
import Totals from './totals.vue'

const ui = useUiStore()
const cart = useCartStore()
const branchStore = useBranchStore()

const step = ref<CheckoutStep>('bag')
const showErrors = ref(false)
const reference = ref(orderReference())
const sentBranch = ref('')

const details = persistedRef<OrderDetails>(
  'ejanla:details',
  { name: '', fulfilment: 'pickup', address: '', notes: '' },
  (v): v is OrderDetails => typeof v === 'object' && v !== null && 'name' in v && 'fulfilment' in v,
)

const missing = computed(() => detailsMissing(details.value))

const TITLES: Record<CheckoutStep, string> = {
  bag: 'Your bag',
  details: 'Your details',
  review: 'Review & send',
  sent: 'Sent',
}
const title = computed(() => TITLES[step.value])

const waLink = computed(() =>
  whatsappLink(
    branchStore.branch.whatsappIntl,
    orderMessage({
      reference: reference.value,
      branch: branchStore.branch,
      lines: cart.resolved,
      subtotal: cart.subtotal,
      isEstimate: cart.isEstimate,
      details: details.value,
    }),
  ),
)

const nextSteps = computed<{ icon: IconName; title: string; body: string }[]>(() => {
  const f = details.value.fulfilment
  return [
    { icon: 'whatsapp', title: 'Branch confirms on WhatsApp', body: 'Total, timing and any delivery fee.' },
    { icon: 'fire', title: 'The kitchen gets cooking', body: 'Made fresh once your order is confirmed.' },
    f === 'delivery'
      ? { icon: 'delivery', title: 'Out for delivery', body: details.value.address || 'To your address.' }
      : f === 'pickup'
        ? { icon: 'branch', title: 'Ready for pickup', body: branchStore.branch.address }
        : { icon: 'dine', title: 'Your table is waiting', body: branchStore.branch.address },
  ]
})

function onBranch(value: string | number | undefined) {
  if (isBranchId(value)) branchStore.select(value)
}

function back() {
  step.value = step.value === 'review' ? 'details' : 'bag'
}

function toReview() {
  showErrors.value = true
  if (missing.value.length) return
  showErrors.value = false
  reference.value = orderReference()
  step.value = 'review'
}

function onSent() {
  sentBranch.value = branchStore.branch.name
  // let the link open first, then move on
  setTimeout(() => (step.value = 'sent'), 300)
}

function startOver() {
  cart.clear()
  details.value.notes = ''
  step.value = 'bag'
  ui.bagOpen = false
}

function goToMenu() {
  ui.bagOpen = false
  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
}

// reopening after a finished order starts a fresh bag view
watch(
  () => ui.bagOpen,
  (open) => {
    if (open && step.value === 'sent' && cart.count > 0) step.value = 'bag'
    if (open && cart.count === 0 && step.value !== 'sent') step.value = 'bag'
  },
)
</script>
