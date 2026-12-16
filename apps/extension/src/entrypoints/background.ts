// SPDX-License-Identifier: MIT
import { detectTechnologies, type ScanResult } from '@stackspecula/detector'
import browser from 'webextension-polyfill'
import { runOptInDeepProbes } from '../probes.js'
import type {
  ContentCollectResponse,
  ExtensionMessage,
  ExtensionSettings,
  TabNetworkBuffer,
  TabScanPayload,
} from '../types/messages.js'
import {
  DEFAULT_SETTINGS,
  extractFingerprintQueryLists,
  isHostIgnored,
  isScannableUrl,
  mergeTabSignals,
  parseSetCookieHeader,
} from '../utils/signals.js'

const MAX_BUFFERED_URLS = 600
const SAME_ORIGIN_TECH_HEADERS = new Set([
  'server',
  'x-powered-by',
  'x-runtime',
  'x-aspnet-version',
  'x-aspnetmvc-version',
  'x-drupal-cache',
  'x-drupal-dynamic-cache',
  'x-generator',
  'x-vercel-id',
  'x-vercel-cache',
  'x-nf-request-id',
  'cf-ray',
  'x-amz-cf-id',
  'x-served-by',
  'x-cache',
  'x-shopify-stage',
  'x-github-request-id',
  'x-render-origin-server',
  'fly-request-id',
  'x-railway-edge',
  'alt-svc',
  'strict-transport-security',
  'content-security-policy',
])
const SETTINGS_KEY = 'stackspecula_settings'
const TAB_BUFFER_PREFIX = 'stackspecula_tab_buffer_'
const TAB_RESULT_PREFIX = 'stackspecula_tab_result_'
const AUTO_SCAN_CACHE_TTL_MS = 30_000
const WEB_ORIGINS = ['http://*/*', 'https://*/*']

interface SessionStorageArea {
  get(keys?: string | string[] | null): Promise<Record<string, unknown>>
  set(items: Record<string, unknown>): Promise<void>
  remove(keys: string | string[]): Promise<void>
}

interface SerializedTabNetworkBuffer {
  url: string
  headers: Record<string, string[]>
  cookies: Record<string, string>
  requests: string[]
  scripts: string[]
  stylesheets: string[]
  updatedAt: number
}

const tabBuffers = new Map<number, TabNetworkBuffer>()
const tabResults = new Map<number, ScanResult>()
const inFlightScans = new Map<number, Promise<TabScanPayload>>()

function getSessionStorage(): SessionStorageArea | null {
  const storage = browser.storage as unknown as
    { session?: Partial<SessionStorageArea> } | undefined
  if (
    typeof storage?.session?.get === 'function' &&
    typeof storage.session.set === 'function' &&
    typeof storage.session.remove === 'function'
  ) {
    return storage.session as SessionStorageArea
  }
  const chromeSession = (
    globalThis as unknown as { chrome?: { storage?: { session?: Partial<SessionStorageArea> } } }
  ).chrome?.storage?.session
  if (
    typeof chromeSession?.get === 'function' &&
    typeof chromeSession.set === 'function' &&
    typeof chromeSession.remove === 'function'
  ) {
    return chromeSession as SessionStorageArea
  }
  return null
}

function bufferStorageKey(tabId: number): string {
  return `${TAB_BUFFER_PREFIX}${tabId}`
}

function resultStorageKey(tabId: number): string {
  return `${TAB_RESULT_PREFIX}${tabId}`
}

function serializeBuffer(buf: TabNetworkBuffer): SerializedTabNetworkBuffer {
  const cookieNamesOnly: Record<string, string> = {}
  for (const name of Object.keys(buf.cookies)) {
    cookieNamesOnly[name] = ''
  }
  return {
    url: buf.url,
    headers: buf.headers,
    cookies: cookieNamesOnly,
    requests: [...buf.requests],
    scripts: [...buf.scripts],
    stylesheets: [...buf.stylesheets],
    updatedAt: buf.updatedAt,
  }
}

function deserializeBuffer(raw: unknown): TabNetworkBuffer | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const obj = raw as Partial<SerializedTabNetworkBuffer>
  return {
    url: typeof obj.url === 'string' ? obj.url : '',
    headers: obj.headers && typeof obj.headers === 'object' ? obj.headers : {},
    cookies: obj.cookies && typeof obj.cookies === 'object' ? obj.cookies : {},
    requests: new Set<string>(Array.isArray(obj.requests) ? obj.requests : []),
    scripts: new Set<string>(Array.isArray(obj.scripts) ? obj.scripts : []),
    stylesheets: new Set<string>(Array.isArray(obj.stylesheets) ? obj.stylesheets : []),
    updatedAt: typeof obj.updatedAt === 'number' ? obj.updatedAt : Date.now(),
  }
}

async function persistTabBuffer(tabId: number, buf: TabNetworkBuffer): Promise<void> {
  const session = getSessionStorage()
  if (!session) return
  try {
    await session.set({ [bufferStorageKey(tabId)]: serializeBuffer(buf) })
  } catch {
    // Ignore session storage quota or availability errors
  }
}

async function loadTabBuffer(tabId: number): Promise<TabNetworkBuffer | undefined> {
  const cached = tabBuffers.get(tabId)
  if (cached) return cached
  const session = getSessionStorage()
  if (!session) return undefined
  try {
    const key = bufferStorageKey(tabId)
    const raw = await session.get(key)
    const restored = deserializeBuffer(raw[key])
    if (restored && !tabBuffers.has(tabId)) {
      tabBuffers.set(tabId, restored)
    }
    return tabBuffers.get(tabId) ?? restored
  } catch {
    return undefined
  }
}

async function persistTabResult(tabId: number, result: ScanResult): Promise<void> {
  tabResults.set(tabId, result)
  const session = getSessionStorage()
  if (!session) return
  try {
    await session.set({ [resultStorageKey(tabId)]: result })
  } catch {
    // Ignore session storage quota or availability errors
  }
}

async function loadTabResult(tabId: number): Promise<ScanResult | undefined> {
  const cached = tabResults.get(tabId)
  if (cached) return cached
  const session = getSessionStorage()
  if (!session) return undefined
  try {
    const key = resultStorageKey(tabId)
    const raw = await session.get(key)
    const restored = raw[key] as ScanResult | undefined
    if (restored && typeof restored === 'object' && !tabResults.has(tabId)) {
      tabResults.set(tabId, restored)
    }
    return tabResults.get(tabId) ?? restored
  } catch {
    return undefined
  }
}

async function deleteTabState(tabId: number): Promise<void> {
  tabBuffers.delete(tabId)
  tabResults.delete(tabId)
  const session = getSessionStorage()
  if (!session) return
  try {
    await session.remove([bufferStorageKey(tabId), resultStorageKey(tabId)])
  } catch {
    // Ignore session storage cleanup errors
  }
}

async function clearAllTabBuffers(): Promise<void> {
  tabBuffers.clear()
  const session = getSessionStorage()
  if (!session) return
  try {
    const all = await session.get(null)
    const bufferKeys = Object.keys(all).filter((k) => k.startsWith(TAB_BUFFER_PREFIX))
    if (bufferKeys.length > 0) {
      await session.remove(bufferKeys)
    }
  } catch {
    // Ignore session storage cleanup errors
  }
}

let cachedSettings: ExtensionSettings | null = null

async function loadSettings(): Promise<ExtensionSettings> {
  if (cachedSettings) return cachedSettings
  const raw = await browser.storage.local.get([SETTINGS_KEY])
  const stored = (raw[SETTINGS_KEY] ?? {}) as Partial<ExtensionSettings>
  const theme = stored.theme === 'dark' ? 'dark' : 'light'

  cachedSettings = {
    ...DEFAULT_SETTINGS,
    ...stored,
    theme,
  }
  return cachedSettings
}

async function saveSettings(patch: Partial<ExtensionSettings>): Promise<ExtensionSettings> {
  const current = await loadSettings()
  const nextTheme = patch.theme === 'dark' || patch.theme === 'light' ? patch.theme : current.theme
  cachedSettings = {
    ...current,
    ...patch,
    theme: nextTheme,
  }
  await browser.storage.local.set({
    [SETTINGS_KEY]: cachedSettings,
    stackspecula_theme: nextTheme,
  })
  return cachedSettings
}

function getOrCreateBuffer(tabId: number, url = ''): TabNetworkBuffer {
  let buf = tabBuffers.get(tabId)
  if (!buf) {
    buf = {
      url,
      headers: {},
      cookies: {},
      requests: new Set<string>(),
      scripts: new Set<string>(),
      stylesheets: new Set<string>(),
      updatedAt: Date.now(),
    }
    tabBuffers.set(tabId, buf)
  }
  return buf
}

let webRequestRegistered = false
let permissionSyncSeq = 0

const onHeadersReceived = (details: browser.WebRequest.OnHeadersReceivedDetailsType) => {
  if (details.tabId < 0) return

  if (details.type === 'main_frame') {
    const fresh = {
      url: details.url,
      headers: {} as Record<string, string[]>,
      cookies: {} as Record<string, string>,
      requests: new Set<string>(),
      scripts: new Set<string>(),
      stylesheets: new Set<string>(),
      updatedAt: Date.now(),
    }
    for (const h of details.responseHeaders ?? []) {
      const name = h.name.toLowerCase()
      const value = h.value ?? ''
      if (name === 'set-cookie') {
        parseSetCookieHeader(value, fresh.cookies)
      } else {
        fresh.headers[name] = [...(fresh.headers[name] ?? []), value]
      }
    }
    tabBuffers.set(details.tabId, fresh)
    void persistTabBuffer(details.tabId, fresh)
    return
  }

  if (details.type === 'xmlhttprequest') {
    const existing = tabBuffers.get(details.tabId)
    if (!existing || !existing.url) return
    try {
      if (new URL(details.url).origin !== new URL(existing.url).origin) return
    } catch {
      return
    }
    let mutated = false
    for (const h of details.responseHeaders ?? []) {
      const name = h.name.toLowerCase()
      const value = h.value ?? ''
      if (name === 'set-cookie') {
        parseSetCookieHeader(value, existing.cookies)
        mutated = true
      } else if (SAME_ORIGIN_TECH_HEADERS.has(name) && !(name in existing.headers)) {
        existing.headers[name] = [value]
        mutated = true
      }
    }
    if (mutated) {
      existing.updatedAt = Date.now()
      void persistTabBuffer(details.tabId, existing)
    }
  }
}

function recordCompletedRequest(
  buf: TabNetworkBuffer,
  details: browser.WebRequest.OnCompletedDetailsType,
): void {
  if (buf.requests.size < MAX_BUFFERED_URLS) {
    buf.requests.add(details.url)
  }
  if (details.type === 'script' && buf.scripts.size < MAX_BUFFERED_URLS) {
    buf.scripts.add(details.url)
  } else if (details.type === 'stylesheet' && buf.stylesheets.size < MAX_BUFFERED_URLS) {
    buf.stylesheets.add(details.url)
  }
  buf.updatedAt = Date.now()
}

const onRequestCompleted = (details: browser.WebRequest.OnCompletedDetailsType) => {
  if (details.tabId < 0) return
  const existing = tabBuffers.get(details.tabId)
  if (existing) {
    recordCompletedRequest(existing, details)
    void persistTabBuffer(details.tabId, existing)
    return
  }

  void (async () => {
    const restored = (await loadTabBuffer(details.tabId)) ?? getOrCreateBuffer(details.tabId)
    recordCompletedRequest(restored, details)
    await persistTabBuffer(details.tabId, restored)
  })()
}

function registerWebRequestObservers(): void {
  if (webRequestRegistered || !browser.webRequest?.onHeadersReceived) return

  let registered = false
  try {
    // Chrome MV3 requires 'extraHeaders' to expose Set-Cookie in responseHeaders
    ;(
      browser.webRequest.onHeadersReceived.addListener as unknown as (
        cb: typeof onHeadersReceived,
        filter: { urls: string[] },
        extra: string[],
      ) => void
    )(onHeadersReceived, { urls: WEB_ORIGINS }, ['responseHeaders', 'extraHeaders'])
    registered = true
  } catch {
    try {
      browser.webRequest.onHeadersReceived.addListener(onHeadersReceived, { urls: WEB_ORIGINS }, [
        'responseHeaders',
      ])
      registered = true
    } catch {
      // Ignore if host permission is required before attaching webRequest listeners
    }
  }

  if (browser.webRequest.onCompleted) {
    try {
      browser.webRequest.onCompleted.addListener(onRequestCompleted, { urls: WEB_ORIGINS })
      registered = true
    } catch {
      // Ignore if host permission is required before attaching webRequest listeners
    }
  }

  if (registered) {
    webRequestRegistered = true
  }
}

function unregisterWebRequestObservers(): void {
  if (!webRequestRegistered) return
  try {
    browser.webRequest?.onHeadersReceived?.removeListener(onHeadersReceived)
    browser.webRequest?.onCompleted?.removeListener(onRequestCompleted)
  } catch {
    // Ignore listener cleanup failures on partial browser implementations
  }
  tabBuffers.clear()
  webRequestRegistered = false
}

async function hasWebHostPermission(): Promise<boolean> {
  if (!browser.permissions?.contains) return false
  try {
    return await browser.permissions.contains({ origins: WEB_ORIGINS })
  } catch {
    return false
  }
}

export async function syncWebRequestObservers(): Promise<boolean> {
  if (!browser.permissions?.contains) return false
  const seq = ++permissionSyncSeq
  const granted = await hasWebHostPermission()

  if (seq !== permissionSyncSeq) return granted

  if (granted) {
    registerWebRequestObservers()
  } else {
    unregisterWebRequestObservers()
    await clearAllTabBuffers()
  }
  return granted
}

async function updateBadge(tabId: number, count: number | null): Promise<void> {
  if (!browser.action?.setBadgeText) return
  try {
    await browser.action.setBadgeText({
      tabId,
      text: count === null ? '' : String(count),
    })
    if (count !== null && browser.action.setBadgeBackgroundColor) {
      await browser.action.setBadgeBackgroundColor({ tabId, color: '#FACC15' })
    }
    const actionWithExtras = browser.action as unknown as {
      setBadgeTextColor?: (details: { tabId: number; color: string }) => Promise<void>
      setTitle?: (details: { tabId: number; title: string }) => Promise<void>
    }
    if (count !== null && actionWithExtras.setBadgeTextColor) {
      await actionWithExtras.setBadgeTextColor({ tabId, color: '#0A0A0A' })
    }
    if (actionWithExtras.setTitle) {
      const title =
        count === null
          ? 'Stackspecula'
          : `Stackspecula — ${count} ${count === 1 ? 'technology' : 'technologies'} detected`
      await actionWithExtras.setTitle({ tabId, title })
    }
  } catch {
    // Ignore badge styling errors on browsers with partial badge APIs
  }
}

async function injectScriptsIntoTab(tabId: number): Promise<void> {
  if (!browser.scripting?.executeScript) return

  // Attempt direct MAIN-world injection first so strict-CSP sites still expose JS globals
  try {
    await (
      browser.scripting.executeScript as unknown as (opts: {
        target: { tabId: number }
        files: string[]
        world?: 'MAIN' | 'ISOLATED'
      }) => Promise<unknown>
    )({
      target: { tabId },
      files: ['scripts/injected.js'],
      world: 'MAIN',
    })
  } catch {
    // Fallback handled by content.ts <script> tag injection when world: 'MAIN' is unavailable
  }

  await browser.scripting.executeScript({
    target: { tabId },
    files: ['scripts/content.js'],
  })
}

async function runTabScan(tabId: number, force = false): Promise<TabScanPayload> {
  const settings = await loadSettings()
  const tab = await browser.tabs.get(tabId)
  const url = tab.url

  if (!isScannableUrl(url)) {
    await updateBadge(tabId, null)
    return { status: 'unsupported' }
  }

  if (isHostIgnored(url, settings.ignoredHosts)) {
    await updateBadge(tabId, null)
    return { status: 'ignored' }
  }

  const cached = await loadTabResult(tabId)
  if (
    !force &&
    cached &&
    cached.url === url &&
    Date.now() - cached.scannedAt < AUTO_SCAN_CACHE_TTL_MS
  ) {
    await updateBadge(tabId, cached.technologies.length)
    return { status: 'ok', result: cached }
  }

  try {
    const { jsPaths, domSelectors, domRules } = extractFingerprintQueryLists(
      settings.customFingerprints,
    )
    await injectScriptsIntoTab(tabId)
    const contentSignals = (await browser.tabs.sendMessage(tabId, {
      type: 'STACKSPECULA_COLLECT_SIGNALS',
      jsPaths,
      domSelectors,
      domRules,
    } satisfies ExtensionMessage)) as ContentCollectResponse

    const probeSignals = await runOptInDeepProbes(url, settings.enableDeepProbes)
    const networkBuffer = await loadTabBuffer(tabId)
    const merged = mergeTabSignals(
      {
        ...contentSignals,
        html: [contentSignals.html ?? '', probeSignals.html ?? ''].filter(Boolean).join('\n'),
      },
      networkBuffer,
    )

    const result = detectTechnologies(merged, {
      customFingerprints: settings.customFingerprints,
      enabledCategories: settings.enabledCategories,
    })

    await persistTabResult(tabId, result)
    await updateBadge(tabId, result.technologies.length)
    return { status: 'ok', result }
  } catch (err) {
    // Fallback to passive network header/cookie/script buffer when content injection is blocked
    const networkBuffer = await loadTabBuffer(tabId)
    if (
      networkBuffer &&
      (Object.keys(networkBuffer.headers).length > 0 ||
        Object.keys(networkBuffer.cookies).length > 0 ||
        networkBuffer.scripts.size > 0)
    ) {
      const merged = mergeTabSignals({ url, title: tab.title ?? '' }, networkBuffer)
      const result = detectTechnologies(merged, {
        customFingerprints: settings.customFingerprints,
        enabledCategories: settings.enabledCategories,
      })
      await persistTabResult(tabId, result)
      await updateBadge(tabId, result.technologies.length)
      return { status: 'ok', result }
    }
    const msg = err instanceof Error ? err.message : String(err)
    return { status: 'error', error: msg }
  }
}

async function scanTab(tabId: number, force = false): Promise<TabScanPayload> {
  if (!force) {
    const existing = inFlightScans.get(tabId)
    if (existing) return existing
  }
  const promise = runTabScan(tabId, force).finally(() => {
    if (inFlightScans.get(tabId) === promise) {
      inFlightScans.delete(tabId)
    }
  })
  inFlightScans.set(tabId, promise)
  return promise
}

export async function autoScanTab(tabId: number, force = false): Promise<TabScanPayload | null> {
  if (tabId < 0) return null
  const granted = await hasWebHostPermission()
  if (!granted) {
    const cached = await loadTabResult(tabId)
    if (cached) {
      await updateBadge(tabId, cached.technologies.length)
      return { status: 'ok', result: cached }
    }
    return null
  }
  try {
    return await scanTab(tabId, force)
  } catch {
    return null
  }
}

async function autoScanOpenActiveTabs(force = false): Promise<void> {
  if (!browser.tabs?.query) return
  if (!(await hasWebHostPermission())) return
  try {
    const tabs = await browser.tabs.query({ active: true })
    for (const tab of tabs) {
      if (tab.id !== undefined && isScannableUrl(tab.url)) {
        void autoScanTab(tab.id, force)
      }
    }
  } catch {
    // Ignore tab query errors during startup or restricted windows
  }
}

registerWebRequestObservers()
void syncWebRequestObservers().then((granted) => {
  if (granted) void autoScanOpenActiveTabs(false)
})

browser.permissions?.onAdded?.addListener(() => {
  void syncWebRequestObservers().then((granted) => {
    if (granted) void autoScanOpenActiveTabs(true)
  })
})

browser.permissions?.onRemoved?.addListener(() => {
  void syncWebRequestObservers()
})

browser.tabs?.onUpdated?.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' && changeInfo.url) {
    tabResults.delete(tabId)
    void updateBadge(tabId, null)
    return
  }

  const targetUrl = changeInfo.url ?? tab?.url
  if (changeInfo.status === 'complete') {
    if (isScannableUrl(targetUrl)) {
      void autoScanTab(tabId, false)
    } else if (targetUrl) {
      void updateBadge(tabId, null)
    }
    return
  }

  if (changeInfo.url && tab?.status === 'complete' && isScannableUrl(changeInfo.url)) {
    void autoScanTab(tabId, true)
  }
})

browser.tabs?.onActivated?.addListener(({ tabId }) => {
  void (async () => {
    try {
      const tab = await browser.tabs.get(tabId)
      if (!isScannableUrl(tab.url)) {
        await updateBadge(tabId, null)
        return
      }
      const cached = await loadTabResult(tabId)
      if (cached && cached.url === tab.url) {
        await updateBadge(tabId, cached.technologies.length)
        return
      }
      await autoScanTab(tabId, false)
    } catch {
      // Ignore closed or restricted tabs
    }
  })()
})

browser.tabs?.onRemoved?.addListener((tabId) => {
  inFlightScans.delete(tabId)
  void deleteTabState(tabId)
})

browser.runtime.onStartup?.addListener(() => {
  void syncWebRequestObservers().then((granted) => {
    if (granted) void autoScanOpenActiveTabs(false)
  })
})

browser.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    void saveSettings(DEFAULT_SETTINGS)
  }
  void syncWebRequestObservers().then((granted) => {
    if (granted) void autoScanOpenActiveTabs(true)
  })
})

browser.runtime.onMessage.addListener((message: unknown, sender): Promise<unknown> | undefined => {
  if (typeof message !== 'object' || message === null || !('type' in message)) {
    return undefined
  }
  const msg = message as ExtensionMessage

  switch (msg.type) {
    case 'STACKSPECULA_PING':
      return Promise.resolve({
        ok: true,
        version: browser.runtime.getManifest().version,
      })

    case 'STACKSPECULA_SCAN_TAB':
      return scanTab(msg.tabId, Boolean(msg.force))

    case 'STACKSPECULA_GET_TAB_RESULT':
      return (async () => {
        const result = await loadTabResult(msg.tabId)
        return {
          status: result ? 'ok' : 'unsupported',
          result,
        } satisfies TabScanPayload
      })()

    case 'STACKSPECULA_SPA_CHANGED': {
      const tabId = sender.tab?.id
      if (tabId === undefined) return Promise.resolve({ ok: false })
      return (async () => {
        const settings = await loadSettings()
        if (!settings.autoRescanSpa) return { skipped: true }
        return scanTab(tabId, true)
      })()
    }

    case 'STACKSPECULA_GET_SETTINGS':
      return loadSettings()

    case 'STACKSPECULA_SET_SETTINGS':
      return saveSettings(msg.patch)

    default:
      return undefined
  }
})
