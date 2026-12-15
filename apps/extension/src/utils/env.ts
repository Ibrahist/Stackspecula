// SPDX-License-Identifier: MIT

/**
 * Returns true when running inside a packaged browser extension
 * (Chrome, Brave, Edge, Firefox, etc.) rather than a standard HTTP/HTTPS web page.
 */
export function isBrowserExtensionContext(): boolean {
  if (typeof window === 'undefined') return false
  const proto = window.location?.protocol ?? ''
  if (
    proto === 'chrome-extension:' ||
    proto === 'moz-extension:' ||
    proto === 'safari-web-extension:' ||
    proto === 'extension:'
  ) {
    return true
  }
  const g = globalThis as unknown as {
    chrome?: { runtime?: { id?: string } }
    browser?: { runtime?: { id?: string } }
  }
  return Boolean(g.chrome?.runtime?.id || g.browser?.runtime?.id)
}
