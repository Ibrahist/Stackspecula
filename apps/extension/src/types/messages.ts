// SPDX-License-Identifier: MIT
import type {
  CategoryId,
  ScanResult,
  ScanSignals,
  TechnologyFingerprint,
} from '@stackspecula/detector'

export type ThemeMode = 'light' | 'dark'

export interface ExtensionSettings {
  theme: ThemeMode
  enabledCategories: CategoryId[]
  ignoredHosts: string[]
  enableDeepProbes: boolean
  autoRescanSpa: boolean
  customFingerprints: TechnologyFingerprint[]
}

export interface MainWorldGlobalsMessage {
  source: 'stackspecula-injected'
  type: 'GLOBALS_RESULT'
  nonce: string
  globals: Record<string, string | number | boolean | null>
}

export interface MainWorldSpaNavMessage {
  source: 'stackspecula-injected'
  type: 'SPA_NAV'
  url: string
}

export type MainWorldMessage = MainWorldGlobalsMessage | MainWorldSpaNavMessage

export interface DomRuleQuery {
  attributes: string[]
  properties: string[]
}

export type ExtensionMessage =
  | { type: 'STACKSPECULA_PING' }
  | { type: 'STACKSPECULA_SCAN_TAB'; tabId: number; force?: boolean }
  | { type: 'STACKSPECULA_GET_TAB_RESULT'; tabId: number }
  | {
      type: 'STACKSPECULA_COLLECT_SIGNALS'
      jsPaths?: string[]
      domSelectors?: string[]
      domRules?: Record<string, DomRuleQuery>
    }
  | { type: 'STACKSPECULA_SPA_CHANGED'; url: string }
  | { type: 'STACKSPECULA_GET_SETTINGS' }
  | { type: 'STACKSPECULA_SET_SETTINGS'; patch: Partial<ExtensionSettings> }

export interface TabNetworkBuffer {
  url: string
  headers: Record<string, string[]>
  cookies: Record<string, string>
  requests: Set<string>
  scripts: Set<string>
  stylesheets: Set<string>
  updatedAt: number
}

export interface TabScanPayload {
  status: 'ok' | 'ignored' | 'unsupported' | 'error'
  result?: ScanResult
  error?: string
}

export type ContentCollectResponse = Omit<ScanSignals, 'headers'>
