<template>
  <footer class="grain relative overflow-hidden bg-flow-s2 pt-20 pb-32 text-base-0 md:pb-12">
    <n-torn-edge edge="top" class="text-base-0" :seed="61" />

    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <sh-wordmark />
          <p class="mt-5 max-w-xs text-base-0/70">{{ BRAND.footerLine }}</p>

          <div class="mt-6 flex flex-wrap gap-2">
            <n-button :href="SOCIAL.instagram" external color="cream" variant="outline" size="sm">
              <n-icon name="instagram" /> {{ SOCIAL.instagramHandle }}
            </n-button>
            <n-button :href="SOCIAL.linktree" external color="cream" variant="outline" size="sm">
              <n-icon name="linktree" /> TikTok &amp; Linktree
            </n-button>
          </div>
          <div class="mt-2 flex flex-wrap gap-2">
            <n-button :href="SOCIAL.glovo" external color="cream" variant="ghost" size="sm">
              Order on Glovo <n-icon name="external" />
            </n-button>
            <n-button :href="SOCIAL.chowdeck" external color="cream" variant="ghost" size="sm">
              Order on Chowdeck <n-icon name="external" />
            </n-button>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div v-for="b in BRANCHES" :key="b.id" class="text-sm">
            <p class="font-display text-xl">{{ b.name }}</p>
            <p class="mt-2 leading-snug text-base-0/60">{{ b.address }}</p>
            <p class="mt-2 text-base-0/60">{{ b.hoursLabel }}</p>
            <div class="mt-3 flex flex-col gap-1">
              <a :href="telLink(b.phoneIntl)" class="inline-flex items-center gap-2 hover:text-accent-150">
                <n-icon name="call" class="text-accent-500" /> Call {{ b.phone }}
              </a>
              <a
                :href="whatsappLink(b.whatsappIntl)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 hover:text-accent-150"
              >
                <n-icon name="whatsapp" class="text-accent-500" /> WhatsApp {{ b.whatsapp }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- oversized outlined wordmark, cropped by the page edge -->
      <p
        class="mt-16 -mb-4 font-display text-[22vw] leading-[0.8] text-transparent select-none [-webkit-text-stroke:1px_var(--flow-stroke)] lg:text-[13.5rem]"
        aria-hidden="true"
      >
        Ejanla
      </p>

      <div
        class="flex flex-col gap-2 border-t border-flow-stroke pt-6 text-xs text-base-0/50 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© 2026 Ejanla Foods. All rights reserved.</p>
        <p>Abuja · Lekki · Surulere</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { NButton, NIcon, NTornEdge } from '@/components/n'
import { BRAND } from '@/features/brand/domain/brand'
import { BRANCHES } from '@/features/branches/domain/branches'
import { SOCIAL, telLink, whatsappLink } from '@/utils/links'
import ShWordmark from '../sh-wordmark/index.vue'
</script>
