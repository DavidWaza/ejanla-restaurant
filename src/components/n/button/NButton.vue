<template>
  <component
    :is="href ? 'a' : 'button'"
    data-slot="button"
    :href="href"
    :type="href ? undefined : type"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :class="cn(buttonVariants({ color, variant, size, block }), props.class)"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import { buttonVariants, type ButtonVariants } from './button-variants'

const props = withDefaults(
  defineProps<{
    color?: ButtonVariants['color']
    variant?: ButtonVariants['variant']
    size?: ButtonVariants['size']
    block?: boolean
    href?: string
    /** Opens in a new tab — WhatsApp, maps, delivery partners. */
    external?: boolean
    type?: 'button' | 'submit'
    class?: HTMLAttributes['class']
  }>(),
  {
    color: 'primary',
    variant: 'solid',
    size: 'default',
    block: false,
    href: undefined,
    external: false,
    type: 'button',
    class: undefined,
  },
)
</script>
