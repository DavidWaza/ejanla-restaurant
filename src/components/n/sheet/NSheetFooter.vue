<template>
  <footer
    data-slot="sheet-footer"
    :class="
      cn(
        'shrink-0 border-t border-base-150 bg-base-0 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]',
        props.class,
      )
    "
  >
    <slot />
  </footer>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>
