<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,backdrop-filter] duration-500"
    :class="
      solid
        ? 'bg-base-50/85 text-base-900 shadow-[0_1px_0_var(--base-150)] backdrop-blur-xl'
        : scrolled
          ? 'bg-flow-s2/75 text-base-0 backdrop-blur-xl'
          : 'bg-transparent text-base-0'
    "
  >
    <a
      href="#menu"
      class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-base-0 focus:px-4 focus:py-2 focus:text-base-900"
    >
      Skip to menu
    </a>
    <div class="mx-auto flex h-[var(--header-h)] max-w-7xl items-center gap-4 px-5 sm:px-8">
      <sh-wordmark />

      <nav class="ml-6 hidden items-center gap-1 lg:flex" aria-label="Sections">
        <a
          v-for="link in NAV_LINKS"
          :key="link.id"
          :href="`#${link.id}`"
          class="relative rounded-full px-3 py-2 text-sm font-medium transition-colors"
          :class="[
            active === link.id ? '' : 'opacity-70 hover:opacity-100',
            solid ? 'hover:bg-base-100' : 'hover:bg-base-0/10',
          ]"
          :aria-current="active === link.id ? 'location' : undefined"
        >
          {{ link.label }}
          <span
            class="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent-500 transition-transform duration-300"
            :class="active === link.id ? 'scale-x-100' : 'scale-x-0'"
          />
        </a>
      </nav>

      <div class="ml-auto flex items-center gap-2">
        <span
          class="mr-1 hidden items-center gap-1.5 text-xs font-medium opacity-70 xl:flex"
          :title="branchStore.branch.address"
        >
          <n-icon name="pin" />
          {{ branchStore.branch.name }}
        </span>

        <n-button
          :color="solid ? 'ink' : 'cream'"
          variant="ghost"
          size="icon"
          class="relative"
          :aria-label="`Open bag, ${cart.count} items`"
          @click="ui.openBag()"
        >
          <n-icon name="bag" size="1.35em" />
          <span
            v-if="cart.count"
            :key="cart.count"
            class="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-accent-500 px-1 text-[0.68rem] leading-5 font-bold text-base-0 motion-safe:animate-[bump_.35s_ease-out]"
          >
            {{ cart.count }}
          </span>
        </n-button>

        <n-button class="hidden md:inline-flex" size="sm" @click="ui.requestBooking()">Book a Table</n-button>

        <n-button
          :color="solid ? 'ink' : 'cream'"
          variant="ghost"
          size="icon"
          class="lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          aria-label="Open navigation"
          @click="menuOpen = true"
        >
          <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M4 8h16M4 16h10" />
          </svg>
        </n-button>
      </div>
    </div>
  </header>

  <!-- full-screen nav for small screens -->
  <teleport to="body">
    <transition
      enter-active-class="transition duration-500 ease-[var(--ease-out-expo)]"
      enter-from-class="opacity-0 -translate-y-4"
      leave-active-class="transition duration-200"
      leave-to-class="opacity-0"
    >
      <div
        v-if="menuOpen"
        id="mobile-nav"
        class="grain fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-flow-s2 px-6 pt-5 pb-10 text-base-0"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        @keydown.esc="menuOpen = false"
      >
        <div class="flex items-center justify-between">
          <sh-wordmark @click="menuOpen = false" />
          <n-button color="cream" variant="outline" size="icon" aria-label="Close navigation" @click="menuOpen = false">
            <n-icon name="close" weight="bold" />
          </n-button>
        </div>

        <nav class="mt-12 flex flex-col" aria-label="Sections">
          <a
            v-for="(link, i) in NAV_LINKS"
            :key="link.id"
            :href="`#${link.id}`"
            class="flex items-baseline justify-between border-b border-flow-stroke py-4 font-display text-4xl motion-safe:animate-[rise-in_.6s_var(--ease-out-expo)_both]"
            :style="{ animationDelay: `${80 + i * 50}ms` }"
            @click="menuOpen = false"
          >
            {{ link.label }}
            <n-icon name="arrow-right" size="0.6em" class="text-accent-500" />
          </a>
        </nav>

        <div class="mt-auto pt-10">
          <n-button block size="lg" @click="bookFromMenu">Book a Table / VIP Lounge</n-button>
          <p class="mt-6 text-sm text-base-0/60">
            {{ branchStore.branch.name }} · {{ branchStore.branch.hoursLabel }}
          </p>
          <a :href="telLink(branchStore.branch.phoneIntl)" class="mt-1 block text-lg font-semibold">
            {{ branchStore.branch.phone }}
          </a>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { NButton, NIcon } from '@/components/n'
import { NAV_LINKS } from '@/features/brand/domain/brand'
import { useBranchStore } from '@/stores/branch-store'
import { useCartStore } from '@/stores/cart-store'
import { useUiStore } from '@/stores/ui-store'
import { telLink } from '@/utils/links'
import { useActiveSection } from '../../composition/use-active-section'
import ShWordmark from '../sh-wordmark/index.vue'

const cart = useCartStore()
const ui = useUiStore()
const branchStore = useBranchStore()

const { active, pastHero, scrolled } = useActiveSection(NAV_LINKS.map((l) => l.id))
const menuOpen = ref(false)

/** Transparent over the dark hero; solid cream everywhere else. */
const solid = computed(() => pastHero.value)

watch(menuOpen, (open) => (document.documentElement.style.overflow = open ? 'hidden' : ''))

function bookFromMenu() {
  menuOpen.value = false
  ui.requestBooking()
}
</script>
