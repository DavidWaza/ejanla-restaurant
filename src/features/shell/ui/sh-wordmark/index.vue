<template>
  <a href="#top" class="group flex items-center gap-2.5" aria-label="Ejanla Foods, back to top">
    <img
      :src="BRAND.logo"
      alt=""
      width="40"
      height="40"
      class="size-10 rounded-xl bg-base-950 object-contain p-0.5 transition-transform duration-500 group-hover:-rotate-6"
    />
    <span class="flex flex-col leading-none">
      <span class="font-display text-[1.45rem] tracking-tight">Ejanla</span>
      <span class="mt-0.5 text-[0.6rem] font-bold tracking-[0.42em] text-accent-500 uppercase">Foods</span>
    </span>
  </a>
</template>

<script setup lang="ts">
import { BRAND } from '@/features/brand/domain/brand'
</script>
