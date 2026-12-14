<template>
  <sh-header />
  <main>
    <h-hero />
    <bd-vibe />
    <m-menu />
    <sp-specials />
    <ca-catering />
    <ce-gallery />
    <br-branches />
    <sl-shortlets />
    <bk-booking />
    <rv-reviews />
  </main>
  <sh-footer />
  <sh-dock />
  <ct-bag />
</template>

<script setup lang="ts">
import BdVibe from '@/features/brand/ui/bd-vibe/index.vue'
import BkBooking from '@/features/booking/ui/bk-booking/index.vue'
import BrBranches from '@/features/branches/ui/br-branches/index.vue'
import CaCatering from '@/features/catering/ui/ca-catering/index.vue'
import CeGallery from '@/features/celebrations/ui/ce-gallery/index.vue'
import CtBag from '@/features/cart/ui/ct-bag/index.vue'
import HHero from '@/features/hero/ui/h-hero/index.vue'
import MMenu from '@/features/menu/ui/m-menu/index.vue'
import RvReviews from '@/features/reviews/ui/rv-reviews/index.vue'
import ShDock from '@/features/shell/ui/sh-dock/index.vue'
import ShFooter from '@/features/shell/ui/sh-footer/index.vue'
import ShHeader from '@/features/shell/ui/sh-header/index.vue'
import SlShortlets from '@/features/shortlets/ui/sl-shortlets/index.vue'
import SpSpecials from '@/features/specials/ui/sp-specials/index.vue'
</script>
