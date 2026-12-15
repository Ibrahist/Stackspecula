// SPDX-License-Identifier: MIT
import { afterEach, describe, expect, it } from 'vitest'
import { isBrowserExtensionContext } from '../src/utils/env.js'

describe('isBrowserExtensionContext', () => {
  const originalWindow = globalThis.window
  const originalChrome = (globalThis as Record<string, unknown>).chrome

  afterEach(() => {
    if (originalWindow === undefined) {
      delete (globalThis as Record<string, unknown>).window
    } else {
      ;(globalThis as Record<string, unknown>).window = originalWindow
    }
    if (originalChrome === undefined) {
      delete (globalThis as Record<string, unknown>).chrome
    } else {
      ;(globalThis as Record<string, unknown>).chrome = originalChrome
    }
  })

  it('returns true for chrome-extension and moz-extension protocols', () => {
    ;(globalThis as Record<string, unknown>).window = {
      location: { protocol: 'chrome-extension:' },
    }
    expect(isBrowserExtensionContext()).toBe(true)
    ;(globalThis as Record<string, unknown>).window = {
      location: { protocol: 'moz-extension:' },
    }
    expect(isBrowserExtensionContext()).toBe(true)
  })

  it('returns false for regular https web pages without extension runtime', () => {
    delete (globalThis as Record<string, unknown>).chrome
    ;(globalThis as Record<string, unknown>).window = {
      location: { protocol: 'https:' },
    }
    expect(isBrowserExtensionContext()).toBe(false)
  })
})
