<!-- SPDX-License-Identifier: MIT -->
<template>
  <div class="min-h-screen w-full flex flex-col bg-wnx-bg text-wnx-text">
    <AppNavbar />

    <!-- Scanner Header Band -->
    <section class="wnx-hero-backdrop w-full border-b border-wnx-border">
      <div class="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-7 flex flex-col gap-5">
        <!-- Web Preview Banner -->
        <div
          v-if="store.activeTab.tabId === null"
          class="rounded-2xl bg-white/90 border border-blue-200/80 px-4 py-3 shadow-wnx-sm flex flex-wrap items-center justify-between gap-3"
        >
          <div class="flex items-center gap-2.5 text-xs font-semibold text-wnx-text">
            <span
              class="w-7 h-7 rounded-xl bg-blue-50 text-wnx-primary flex items-center justify-center shrink-0"
            >
              <ReactIcon name="LuGlobe" class="w-4 h-4" />
            </span>
            <span>{{ t('popup.webPreviewBanner') }}</span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button
              v-if="!store.scanResult"
              type="button"
              class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors"
              @click="store.loadDemoScan()"
            >
              {{ t('popup.loadDemo') }}
            </button>
            <NuxtLink
              to="/"
              class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-accent hover:bg-wnx-accent-hover text-wnx-black transition-colors"
            >
              {{ t('popup.fullDetails') }}
            </NuxtLink>
          </div>
        </div>

        <!-- Top Bar: Active Tab Summary + Search & Export in Full-Width Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          <!-- Active Tab Card -->
          <section
            class="min-w-0 rounded-3xl bg-white border border-wnx-border p-4 sm:p-5 shadow-wnx-sm flex flex-col justify-between gap-3"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-wnx-muted">
                {{ t('popup.activeTab') }}
              </span>
              <span
                class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-accent text-wnx-black font-mono-version"
              >
                {{
                  store.scanResult
                    ? t('popup.detectedCount', { count: store.scanResult.technologies.length })
                    : store.pingOk
                      ? t('popup.workerOnline')
                      : t('popup.localPreview')
                }}
              </span>
            </div>

            <div class="min-w-0">
              <h1 class="text-lg font-bold truncate" :title="store.activeTab.title">
                {{
                  store.scanResult?.title ||
                  store.activeTab.title ||
                  (store.hydrated ? t('popup.untitledTab') : t('popup.loading'))
                }}
              </h1>
              <p class="text-xs text-wnx-primary truncate font-mono-version mt-0.5">
                {{ store.scanResult?.url || store.activeTab.url || '—' }}
              </p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p aria-live="polite" class="text-xs text-wnx-muted truncate">
                {{
                  store.scanning
                    ? t('popup.scanning')
                    : store.activeTab.rawMessage ||
                      t(store.activeTab.messageKey, store.activeTab.messageParams)
                }}
              </p>
              <button
                type="button"
                :disabled="store.scanning || store.activeTab.status === 'unsupported'"
                class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover disabled:opacity-50 text-white shadow-wnx-sm transition-colors shrink-0 inline-flex items-center gap-1.5"
                @click="store.scanActiveTab(true)"
              >
                <ReactIcon name="LuRefreshCw" class="w-3.5 h-3.5" />
                <span>{{ store.scanning ? t('popup.rescanning') : t('popup.rescan') }}</span>
              </button>
            </div>
          </section>

          <!-- Search + Export Card -->
          <section
            class="min-w-0 rounded-3xl bg-white border border-wnx-border p-4 sm:p-5 shadow-wnx-sm flex flex-col justify-between gap-3"
          >
            <div class="flex items-center gap-2">
              <label for="wnx-search" class="sr-only">{{ t('popup.searchPlaceholder') }}</label>
              <div class="relative flex-1">
                <ReactIcon
                  name="LuSearch"
                  class="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-wnx-muted pointer-events-none"
                />
                <input
                  id="wnx-search"
                  ref="searchInput"
                  v-model="searchQuery"
                  type="search"
                  :disabled="!store.scanResult"
                  :placeholder="t('popup.searchPlaceholder')"
                  class="w-full pl-9 pr-3.5 py-2.5 rounded-full text-xs font-semibold bg-wnx-surface border border-wnx-border text-wnx-text placeholder:text-wnx-muted disabled:opacity-50"
                />
              </div>
              <button
                v-if="searchQuery"
                type="button"
                class="px-3 py-2 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary transition-colors"
                @click="searchQuery = ''"
              >
                {{ t('popup.clearSearch') }}
              </button>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-bold text-wnx-muted mr-1 inline-flex items-center gap-1">
                  <ReactIcon name="LuDownload" class="w-3.5 h-3.5" />
                  {{ t('popup.exportLabel') }}:
                </span>
                <button
                  type="button"
                  :disabled="!store.scanResult"
                  class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
                  @click="downloadExport('json')"
                >
                  JSON
                </button>
                <button
                  type="button"
                  :disabled="!store.scanResult"
                  class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
                  @click="downloadExport('csv')"
                >
                  CSV
                </button>
                <button
                  type="button"
                  :disabled="!store.scanResult"
                  class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
                  @click="downloadExport('md')"
                >
                  MD
                </button>
              </div>

              <button
                type="button"
                :disabled="!store.scanResult"
                class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-accent hover:bg-wnx-accent-hover text-wnx-black disabled:opacity-50 transition-colors inline-flex items-center gap-1.5"
                @click="copySummary()"
              >
                <ReactIcon name="LuClipboardCheck" class="w-3.5 h-3.5" />
                <span>{{ summaryCopied ? t('popup.copied') : t('popup.copySummary') }}</span>
              </button>
            </div>

            <p class="text-xs text-wnx-muted flex items-center gap-1.5">
              <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5 text-emerald-600" />
              {{
                store.settings.enableDeepProbes
                  ? t('popup.deepProbesActive')
                  : t('popup.zeroPrivacy')
              }}
            </p>
          </section>
        </div>
      </div>
    </section>

    <!-- Boxed Results Workspace -->
    <main class="w-full flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-7 flex flex-col">
      <!-- Responsive Masonry Category Layout -->
      <section
        v-if="store.scanResult"
        aria-label="Detected technologies by category"
        class="w-full"
      >
        <p
          v-if="visibleCategories.length === 0"
          class="rounded-3xl bg-wnx-surface border border-wnx-border p-8 text-center text-sm text-wnx-muted"
        >
          {{ t('popup.noResults', { query: searchQuery }) }}
        </p>

        <div v-else class="columns-1 md:columns-2 gap-5">
          <article
            v-for="cat in visibleCategories"
            :key="cat.id"
            class="break-inside-avoid mb-5 rounded-3xl bg-white border border-wnx-border overflow-hidden shadow-wnx-sm"
          >
            <header
              class="px-4 py-3 flex items-center justify-between gap-2 border-b border-wnx-border bg-wnx-surface"
            >
              <div class="flex items-center gap-2 min-w-0">
                <ReactIcon
                  :name="getCategoryReactIcon(cat.id)"
                  class="w-4 h-4 text-wnx-primary shrink-0"
                />
                <h2 class="text-sm font-bold truncate">{{ t(`categories.${cat.id}`) }}</h2>
              </div>
              <span
                class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-wnx-primary text-white font-mono-version shrink-0"
              >
                {{ cat.count }}
              </span>
            </header>

            <div class="p-3.5 flex flex-col gap-2.5">
              <!-- Font Provenance List inside primary-fonts -->
              <ul v-if="cat.id === 'primary-fonts' && filteredFonts.length > 0" class="space-y-2">
                <li
                  v-for="font in filteredFonts"
                  :key="font.family"
                  class="flex items-center justify-between gap-2 rounded-2xl bg-wnx-surface border border-wnx-border px-3.5 py-2.5"
                >
                  <div class="min-w-0">
                    <p class="text-xs font-bold truncate">{{ font.family }}</p>
                    <p class="text-[11px] text-wnx-muted font-mono-version truncate">
                      {{ font.weights.join(', ') }} · {{ font.usagePercent }}%
                    </p>
                  </div>
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-wnx-accent text-wnx-black shrink-0"
                  >
                    {{ t(`fonts.${font.source}`) }}
                  </span>
                </li>
              </ul>

              <!-- CIELAB Color Swatches inside primary-colors -->
              <div
                v-if="cat.id === 'primary-colors' && filteredColors.length > 0"
                class="space-y-2"
              >
                <div class="flex items-center justify-between">
                  <button
                    type="button"
                    class="text-xs font-bold text-wnx-primary hover:underline font-mono-version"
                    @click="cycleColorFormat()"
                  >
                    {{ t('popup.colorFormatToggle', { format: colorFormat.toUpperCase() }) }}
                  </button>
                  <span
                    v-if="copiedColorValue"
                    aria-live="polite"
                    class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-wnx-accent text-wnx-black"
                  >
                    {{ t('popup.copiedColor', { value: copiedColorValue }) }}
                  </span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    v-for="color in filteredColors"
                    :key="color.hex"
                    type="button"
                    class="flex items-center gap-2.5 rounded-2xl bg-wnx-surface border border-wnx-border px-3 py-2 text-left hover:border-wnx-primary transition-colors"
                    :title="`${color.hex} | ${color.rgb} | ${color.hsl}`"
                    @click="copyColor(color[colorFormat])"
                  >
                    <span
                      class="w-6 h-6 rounded-lg border border-black/10 shrink-0"
                      :style="{ backgroundColor: color.hex }"
                    />
                    <span class="min-w-0">
                      <span class="block text-xs font-mono-version font-bold truncate">
                        {{ color[colorFormat] }}
                      </span>
                      <span class="block text-[10px] text-wnx-muted truncate">
                        {{ t(`colors.${color.role}`) }} · {{ color.percentage }}%
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              <!-- Technology Items -->
              <ul v-if="cat.items.length > 0" class="space-y-2">
                <li
                  v-for="tech in cat.items"
                  :key="`${cat.id}-${tech.id}`"
                  class="rounded-2xl bg-wnx-surface border border-wnx-border px-3.5 py-2.5 flex flex-col gap-1.5"
                >
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <TechIconBadge :name="tech.name" :categories="tech.categories" />
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                          <a
                            v-if="sanitizeWebsiteUrl(tech.website)"
                            :href="sanitizeWebsiteUrl(tech.website)"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="text-xs font-bold text-wnx-primary hover:underline truncate"
                            :aria-label="t('popup.visitWebsite', { name: tech.name })"
                          >
                            {{ tech.name }}
                          </a>
                          <span v-else class="text-xs font-bold truncate">{{ tech.name }}</span>

                          <span
                            v-if="tech.version"
                            class="px-1.5 py-0.5 rounded-md bg-white border border-wnx-border text-[10px] font-mono-version font-semibold shrink-0"
                          >
                            v{{ tech.version }}
                          </span>
                        </div>
                        <p
                          v-if="tech.impliedBy && tech.impliedBy.length > 0"
                          class="text-[10px] text-wnx-muted truncate"
                        >
                          {{ t('popup.impliedBy', { source: tech.impliedBy.join(', ') }) }}
                        </p>
                      </div>
                    </div>

                    <span
                      class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-wnx-accent text-wnx-black shrink-0 font-mono-version"
                      :title="t('popup.confidence', { score: tech.confidence })"
                    >
                      {{ tech.confidence }}%
                    </span>
                  </div>

                  <div
                    class="w-full h-1.5 rounded-full bg-slate-200/80 overflow-hidden"
                    role="progressbar"
                    :aria-valuenow="tech.confidence"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    :aria-label="t('popup.confidence', { score: tech.confidence })"
                  >
                    <div
                      class="h-full rounded-full transition-all"
                      :class="tech.confidence >= 80 ? 'bg-wnx-primary' : 'bg-blue-400'"
                      :style="{ width: `${tech.confidence}%` }"
                    />
                  </div>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section
        v-else
        class="rounded-3xl bg-wnx-surface border border-wnx-border p-12 flex-1 flex flex-col items-center justify-center text-center gap-4"
      >
        <span
          class="w-14 h-14 rounded-2xl bg-blue-50 text-wnx-primary flex items-center justify-center"
        >
          <ReactIcon name="LuRadar" class="w-7 h-7" />
        </span>
        <p class="text-sm text-wnx-muted leading-relaxed max-w-md">
          {{ t('popup.emptyHint') }}
        </p>
        <button
          v-if="store.activeTab.tabId === null"
          type="button"
          class="px-5 py-2.5 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors"
          @click="store.loadDemoScan()"
        >
          {{ t('popup.loadDemo') }}
        </button>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { DetectedTechnology } from '@webnaxx/detector'
import { FINGERPRINT_CATEGORIES, type CategoryId } from '@webnaxx/fingerprints'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from '~/composables/useI18n'
import {
  formatAsCsv,
  formatAsJson,
  formatAsMarkdown,
  formatShareableSummary,
  sanitizeWebsiteUrl,
} from '~/src/utils/export'
import { getCategoryReactIcon } from '~/src/utils/icons'
import { useExtensionStore } from '~/stores/extension'

const store = useExtensionStore()
const { t } = useI18n()

const searchQuery = ref('')
const searchInput = ref<HTMLInputElement | null>(null)
const colorFormat = ref<'hex' | 'rgb' | 'hsl'>('hex')
const copiedColorValue = ref('')
const summaryCopied = ref(false)

function onKeyDown(e: KeyboardEvent) {
  if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
    e.preventDefault()
    searchInput.value?.focus()
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeyDown))

function cycleColorFormat() {
  const order: Array<'hex' | 'rgb' | 'hsl'> = ['hex', 'rgb', 'hsl']
  const idx = order.indexOf(colorFormat.value)
  colorFormat.value = order[(idx + 1) % order.length] ?? 'hex'
}

const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase())

const filteredFonts = computed(() => {
  const fonts = store.scanResult?.fonts ?? []
  const q = normalizedQuery.value
  if (!q) return fonts
  return fonts.filter(
    (f) => f.family.toLowerCase().includes(q) || f.source.toLowerCase().includes(q),
  )
})

const filteredColors = computed(() => {
  const colors = store.scanResult?.colors ?? []
  const q = normalizedQuery.value
  if (!q) return colors
  return colors.filter(
    (c) =>
      c.hex.toLowerCase().includes(q) ||
      c.rgb.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q),
  )
})

const visibleCategories = computed(() => {
  const res = store.scanResult
  if (!res) return []
  const q = normalizedQuery.value
  const enabled = new Set(store.settings.enabledCategories)

  const cards: Array<{ id: CategoryId; items: DetectedTechnology[]; count: number }> = []

  for (const catId of FINGERPRINT_CATEGORIES) {
    if (!enabled.has(catId)) continue

    let items = res.grouped[catId] ?? []
    if (catId === 'tech-stack' && items.length === 0) {
      const summaryPool = res.technologies.filter((tech) =>
        tech.categories.some((c) =>
          [
            'javascript-frameworks',
            'cms',
            'ecommerce',
            'programming-languages',
            'ui-frameworks',
            'web-servers',
            'paas',
            'hosting',
            'databases',
            'cdn',
          ].includes(c),
        ),
      )
      items = summaryPool.slice(0, 5)
    }

    if (q) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.version?.toLowerCase().includes(q) ?? false) ||
          catId.toLowerCase().includes(q),
      )
    }

    let extraCount = 0
    if (catId === 'primary-fonts') extraCount = filteredFonts.value.length
    if (catId === 'primary-colors') extraCount = filteredColors.value.length

    const count = items.length + extraCount
    if (count > 0) {
      cards.push({ id: catId, items, count })
    }
  }

  return cards
})

async function copyColor(value: string) {
  try {
    await navigator.clipboard.writeText(value)
  } catch {
    // Fallback silent in non-HTTPS contexts
  }
  copiedColorValue.value = value
  window.setTimeout(() => {
    if (copiedColorValue.value === value) copiedColorValue.value = ''
  }, 1500)
}

async function copySummary() {
  if (!store.scanResult) return
  try {
    await navigator.clipboard.writeText(formatShareableSummary(store.scanResult))
  } catch {
    // Ignore clipboard failure
  }
  summaryCopied.value = true
  window.setTimeout(() => {
    summaryCopied.value = false
  }, 1500)
}

function downloadExport(format: 'json' | 'csv' | 'md') {
  if (!store.scanResult) return
  const host = (() => {
    try {
      return new URL(store.scanResult.url).hostname.replace(/[^a-z0-9.-]/gi, '_')
    } catch {
      return 'scan'
    }
  })()

  const content =
    format === 'json'
      ? formatAsJson(store.scanResult)
      : format === 'csv'
        ? formatAsCsv(store.scanResult)
        : formatAsMarkdown(store.scanResult)

  const mime =
    format === 'json'
      ? 'application/json;charset=utf-8'
      : format === 'csv'
        ? 'text/csv;charset=utf-8'
        : 'text/markdown;charset=utf-8'

  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `webnaxx-${host}.${format}`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
</script>
