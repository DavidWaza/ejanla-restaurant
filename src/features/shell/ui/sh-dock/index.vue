<template>
  <!-- phones: an app-style tab bar with the bag raised in the middle -->
  <nav
    class="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 md:hidden"
    aria-label="Quick actions"
  >
    <div
      class="grid grid-cols-5 items-end rounded-[1.4rem] border border-base-0/10 bg-flow-s2/92 px-1 py-1.5 text-base-0 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.55)] backdrop-blur-xl"
    >
      <a
        v-for="item in left"
        :key="item.href"
        :href="item.href"
        class="flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[0.65rem] font-semibold text-base-0/70 active:bg-base-0/10"
      >
        <n-icon :name="item.icon" size="1.4em" />
        {{ item.label }}
      </a>

      <button
        type="button"
        class="relative mx-auto -mt-7 grid size-15 place-items-center rounded-full bg-accent-500 text-base-0 shadow-[0_10px_24px_-6px_var(--accent-500)] ring-4 ring-base-50 active:scale-95"
        :aria-label="`Open bag, ${cart.count} items`"
        @click="ui.openBag()"
      >
        <n-icon name="bag" size="1.6em" weight="bold" />
        <span
          v-if="cart.count"
          :key="cart.count"
          class="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-base-900 px-1 text-[0.68rem] leading-5 font-bold motion-safe:animate-[bump_.35s_ease-out]"
        >
          {{ cart.count }}
        </span>
      </button>

      <template v-for="item in right" :key="item.label">
        <button
          v-if="item.action"
          type="button"
          class="flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[0.65rem] font-semibold text-base-0/70 active:bg-base-0/10"
          @click="item.action"
        >
          <n-icon :name="item.icon" size="1.4em" />
          {{ item.label }}
        </button>
        <a
          v-else
          :href="item.href"
          class="flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[0.65rem] font-semibold text-base-0/70 active:bg-base-0/10"
        >
          <n-icon :name="item.icon" size="1.4em" />
          {{ item.label }}
        </a>
      </template>
    </div>
  </nav>

  <!-- tablets & desktop: a floating "view bag" pill once there's something in it -->
  <transition
    enter-active-class="transition duration-500 ease-[var(--ease-out-back)]"
    enter-from-class="opacity-0 translate-y-6 scale-95"
    leave-active-class="transition duration-200"
    leave-to-class="opacity-0 translate-y-4"
  >
    <button
      v-if="cart.count && !ui.bagOpen"
      type="button"
      class="fixed right-6 bottom-6 z-40 hidden items-center gap-4 rounded-full bg-base-900 py-2 pr-6 pl-2 text-base-0 shadow-[0_20px_40px_-15px_rgb(0_0_0/0.6)] transition-transform hover:-translate-y-0.5 md:flex"
      @click="ui.openBag()"
    >
      <span class="grid size-11 place-items-center rounded-full bg-accent-500">
        <n-icon name="bag" size="1.3em" weight="bold" />
      </span>
      <span class="text-left leading-tight">
        <span class="block text-xs text-base-0/60">{{ pluralise(cart.count, 'item') }}</span>
        <span class="block font-semibold">
          View bag · {{ cart.isEstimate ? 'from ' : '' }}{{ formatNaira(cart.subtotal) }}
        </span>
      </span>
    </button>
  </transition>
</template>

<script setup lang="ts">
import { NIcon } from '@/components/n'
import { useCartStore } from '@/stores/cart-store'
import { useUiStore } from '@/stores/ui-store'
import { formatNaira, pluralise } from '@/utils/format'
import type { IconName } from '@/utils/icons'

const cart = useCartStore()
const ui = useUiStore()

interface DockItem {
  label: string
  icon: IconName
  href?: string
  action?: () => void
}

const left: DockItem[] = [
  { label: 'Home', icon: 'home', href: '#top' },
  { label: 'Menu', icon: 'dine', href: '#menu' },
]
const right: DockItem[] = [
  { label: 'Book', icon: 'calendar', action: () => ui.requestBooking() },
  { label: 'Branches', icon: 'branch', href: '#branches' },
]
</script>
