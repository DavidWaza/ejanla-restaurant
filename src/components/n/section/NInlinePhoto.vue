<template>
  <span class="whitespace-nowrap"
    ><slot /><span
    data-slot="inline-photo"
    aria-hidden="true"
    :class="
      cn(
        'group/pill mr-[0.06em] ml-[0.14em] inline-block h-[0.74em] w-[1.45em] overflow-hidden rounded-full align-[-0.04em]',
        'shadow-[0_6px_16px_-8px_rgb(20_35_30/0.6)] ring-[0.05em]',
        surface === 'dark' ? 'ring-base-0/80' : 'ring-base-0',
        props.class,
      )
    "
    :style="{ rotate: `${tilt}deg` }"
  >
    <img
      :src="src"
      alt=""
      loading="lazy"
      decoding="async"
      class="size-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/pill:scale-115"
      :style="position ? { objectPosition: position } : undefined"
    /></span
  >{{ after }}</span
  >
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

/**
 * A small pill-shaped photo set inside a headline, after the word it shows:
 * `<n-inline-photo :src="…" after=",">fish</n-inline-photo>`.
 * The word, photo and punctuation never wrap apart. Decorative: the headline
 * text carries the meaning.
 * Use sparingly: a few headlines on the page, not every one.
 */
const props = withDefaults(
  defineProps<{
    src: string
    /** Punctuation that follows the photo, kept on its line. */
    after?: string
    /** Degrees; small values (-5 to 5) read as hand-placed. */
    tilt?: number
    /** CSS object-position, to centre the subject in the pill. */
    position?: string
    surface?: 'light' | 'dark'
    class?: HTMLAttributes['class']
  }>(),
  { after: '', tilt: -3, position: undefined, surface: 'light', class: undefined },
)
</script>
