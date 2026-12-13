<!-- SPDX-License-Identifier: MIT -->
<template>
  <header
    class="sticky top-0 z-30 w-full border-b border-wnx-border/80 bg-white/85 backdrop-blur-md"
  >
    <div
      class="w-full px-4 sm:px-6 lg:px-8 min-h-16 py-2.5 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4"
    >
      <NuxtLink to="/" class="flex items-center gap-2.5 sm:gap-3 group shrink-0">
        <img
          src="/icons/logo.svg"
          alt="Webnaxx logo"
          width="34"
          height="34"
          class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl shadow-wnx-sm transition-transform duration-200 group-hover:scale-105"
        />
        <div class="flex items-center gap-2">
          <span
            class="text-base sm:text-lg font-bold tracking-tight leading-none text-wnx-text group-hover:text-wnx-primary transition-colors"
          >
            Webnaxx
          </span>
          <span
            class="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold bg-wnx-accent text-wnx-black font-mono-version"
          >
            v{{ store.extensionVersion }}
          </span>
        </div>
      </NuxtLink>

      <nav
        :aria-label="t('nav.primaryNav')"
        class="flex items-center gap-1 p-1 rounded-full bg-wnx-surface border border-wnx-border text-xs font-bold"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="px-2.5 sm:px-3.5 py-1.5 rounded-full transition-all inline-flex items-center gap-1.5 whitespace-nowrap"
          :class="
            route.path === item.to
              ? 'bg-wnx-primary text-white shadow-wnx-sm'
              : 'text-wnx-muted hover:text-wnx-text hover:bg-white'
          "
          :aria-current="route.path === item.to ? 'page' : undefined"
        >
          <ReactIcon :name="item.icon" class="w-3.5 h-3.5" />
          <span>{{ t(item.key) }}</span>
        </NuxtLink>
      </nav>

      <div class="hidden lg:flex items-center gap-2 shrink-0">
        <span
          class="px-3 py-1.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 inline-flex items-center gap-1.5"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          100% Local
        </span>
        <NuxtLink
          v-if="route.path !== '/popup'"
          to="/popup"
          class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-all inline-flex items-center gap-1.5"
        >
          <ReactIcon name="LuRadar" class="w-3.5 h-3.5" />
          <span>Open Scanner</span>
        </NuxtLink>
      </div>
    </div>

    <slot name="subnav" />
  </header>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useI18n } from '~/composables/useI18n'
import type { ReactIconName } from '~/src/utils/reactIconsData'
import { useExtensionStore } from '~/stores/extension'

const route = useRoute()
const store = useExtensionStore()
const { t } = useI18n()

const navItems: Array<{ to: string; key: string; icon: ReactIconName }> = [
  { to: '/', key: 'nav.home', icon: 'LuHouse' },
  { to: '/popup', key: 'nav.popup', icon: 'LuRadar' },
  { to: '/options', key: 'nav.options', icon: 'LuSlidersHorizontal' },
]
</script>
