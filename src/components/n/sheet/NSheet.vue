<template>
  <teleport to="body">
    <transition
      enter-active-class="transition-opacity duration-300"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-[60] bg-base-950/55 backdrop-blur-[2px]" @click="close" />
    </transition>

    <transition
      enter-active-class="transition-transform duration-500 ease-[var(--ease-out-expo)]"
      leave-active-class="transition-transform duration-300 ease-in"
      enter-from-class="translate-y-full md:translate-x-full md:translate-y-0"
      leave-to-class="translate-y-full md:translate-x-full md:translate-y-0"
    >
      <div
        v-if="open"
        ref="panel"
        data-slot="sheet"
        role="dialog"
        aria-modal="true"
        :aria-label="label"
        tabindex="-1"
        :class="
          cn(
            'fixed inset-x-0 bottom-0 z-[61] flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[1.75rem] bg-base-50 shadow-2xl outline-none',
            'md:inset-y-3 md:right-3 md:left-auto md:max-h-none md:w-[28rem] md:rounded-[1.75rem]',
            props.class,
          )
        "
        @keydown.esc="close"
      >
        <div class="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-base-150 md:hidden" aria-hidden="true" />
        <slot />
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch, type HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

/**
 * A drawer: bottom sheet on phones, floating side panel from md up.
 * Compose with NSheetHeader / NSheetBody / NSheetFooter.
 */
const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ label: string; class?: HTMLAttributes['class'] }>()

const panel = ref<HTMLElement | null>(null)
let returnFocusTo: HTMLElement | null = null

function close() {
  open.value = false
}

watch(open, async (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) {
    returnFocusTo = document.activeElement as HTMLElement | null
    await nextTick()
    panel.value?.focus()
  } else {
    returnFocusTo?.focus?.()
  }
})

onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})
</script>
