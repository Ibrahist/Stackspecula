<!-- SPDX-License-Identifier: MIT -->
<template>
  <header
    class="sticky top-0 z-40 w-full border-b border-wnx-border/80 bg-white/92 backdrop-blur-md transition-shadow duration-200"
    :class="isScrolled ? 'shadow-wnx-md' : 'shadow-none'"
  >
    <div
      class="w-full px-4 sm:px-6 lg:px-8 min-h-16 py-2.5 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4"
    >
      <NuxtLink to="/" class="flex items-center gap-2.5 sm:gap-3 group shrink-0">
        <img
          src="/icons/logo.svg"
          alt="Stackspecula logo"
          width="34"
          height="34"
          class="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-200 group-hover:scale-105"
        />
        <div class="flex items-center gap-2">
          <span
            class="text-base sm:text-lg font-bold tracking-tight leading-none text-wnx-text group-hover:text-wnx-primary transition-colors"
          >
            Stackspecula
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

      <div class="flex items-center gap-2 shrink-0">
        <a
          href="https://github.com/Ibrahist/Stackspecula"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Stackspecula GitHub repository"
          class="px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-bold bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text shadow-wnx-sm transition-all inline-flex items-center gap-1.5"
        >
          <ReactIcon name="SiGithub" class="w-4 h-4" />
          <span class="hidden sm:inline">GitHub</span>
        </a>
        <NuxtLink
          v-if="route.path !== '/popup'"
          to="/popup"
          class="hidden lg:inline-flex px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-all items-center gap-1.5"
        >
          <ReactIcon name="LuRadar" class="w-3.5 h-3.5" />
          <span>Open Scanner</span>
        </NuxtLink>
      </div>
    </div>

    <!-- Page Sections Navigation Bar -->
    <nav
      aria-label="Homepage sections"
      class="w-full border-t border-wnx-border/70 bg-wnx-surface/85"
    >
      <div
        class="w-full px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-1.5 sm:gap-2 overflow-x-auto"
      >
        <button
          v-for="sec in sectionItems"
          :key="sec.id"
          type="button"
          class="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold border transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          :class="
            route.path === '/' && activeSection === sec.id
              ? 'bg-wnx-primary text-white border-wnx-primary shadow-wnx-sm'
              : 'bg-white border-wnx-border text-wnx-muted hover:text-wnx-primary hover:border-wnx-primary'
          "
          @click="goToSection(sec.id)"
        >
          <ReactIcon
            :name="sec.icon"
            class="w-3.5 h-3.5"
            :class="
              route.path === '/' && activeSection === sec.id ? 'text-white' : 'text-wnx-primary'
            "
          />
          <span>{{ sec.label }}</span>
        </button>
      </div>
    </nav>

    <!-- Scroll Progress Indicator -->
    <div class="w-full h-0.5 bg-transparent overflow-hidden" aria-hidden="true">
      <div
        class="h-full bg-gradient-to-r from-wnx-primary via-blue-400 to-wnx-accent transition-[width] duration-100 ease-out"
        :style="{ width: `${scrollProgress}%` }"
      />
    </div>

    <slot name="subnav" />
  </header>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from '~/composables/useI18n'
import type { ReactIconName } from '~/src/utils/reactIconsData'
import { useExtensionStore } from '~/stores/extension'

const route = useRoute()
const router = useRouter()
const store = useExtensionStore()
const { t } = useI18n()

const isScrolled = ref(false)
const scrollProgress = ref(0)
const activeSection = ref('')

const navItems: Array<{ to: string; key: string; icon: ReactIconName }> = [
  { to: '/', key: 'nav.home', icon: 'LuHouse' },
  { to: '/popup', key: 'nav.popup', icon: 'LuRadar' },
  { to: '/options', key: 'nav.options', icon: 'LuSlidersHorizontal' },
]

const sectionItems: Array<{ id: string; label: string; icon: ReactIconName }> = [
  { id: 'languages-stacks', label: 'Languages & Stacks', icon: 'LuTerminal' },
  { id: 'capabilities', label: 'Capabilities', icon: 'LuLayoutGrid' },
  { id: 'categories', label: 'Fingerprints', icon: 'LuDatabase' },
  { id: 'architecture', label: 'How It Works', icon: 'LuNetwork' },
  { id: 'privacy', label: 'Privacy', icon: 'LuShieldCheck' },
  { id: 'install', label: 'Install', icon: 'LuDownload' },
]

function updateScrollState(): void {
  if (typeof window === 'undefined') return
  const scrollY = window.scrollY
  isScrolled.value = scrollY > 10

  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value =
    docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollY / docHeight) * 100))) : 0

  if (route.path !== '/') {
    activeSection.value = ''
    return
  }

  let current = ''
  const offset = 150
  for (const sec of sectionItems) {
    const el = document.getElementById(sec.id)
    if (el && el.getBoundingClientRect().top <= offset) {
      current = sec.id
    }
  }
  activeSection.value = current
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
  window.addEventListener('resize', updateScrollState, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
  window.removeEventListener('resize', updateScrollState)
})

async function goToSection(id: string): Promise<void> {
  if (route.path !== '/') {
    await router.push('/')
    await nextTick()
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>
